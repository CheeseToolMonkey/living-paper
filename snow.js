/* 冬季场景：飘雪、积雪、滚雪球。只在 MONTHS 里的月份出现，导航右端的雪花按钮可以开关。
   网址后面加 ?snow 可以在其他月份预览。坐标都用窗口坐标，y 向下。 */
(()=>{
const MONTHS=[12,1,2],KEY="kb_snow",SAVE="kb_snow_scene",TIP="kb_snow_tip2";
/* 哪些元素的上沿会积雪，以及最多积多高 */
const LEDGES=[[".home .cols",44],[".chat",44],["footer",30],["figure img",16],[".im img,.md img",11]];
/* 雪球落差超过 FALL 像素就摔散成雪花，只有 KEEP 这么多变回积雪，其余损耗掉 */
const FALL=110,KEEP=.35;
/* 积雪随时间自然变厚：刚打开时是最大高度的 START 倍，之后越来越厚，GROW 秒走完剩下的六成多，最后停在最大高度，免得盖住文字 */
const START=.3,GROW=200;
/* 鼠标不用按：顺着积雪滑就滚出雪球，横穿过去就扫掉左右各 SWEEP 像素的雪。单个雪球超过 MAXB 个时，最早的那个会散掉 */
const SWEEP=26,MAXB=4;
if(!MONTHS.includes(new Date().getMonth()+1)&&!/[?&]snow\b/.test(location.search))return;
const bar=document.querySelector(".sn .ls");if(!bar)return;
const root=document.documentElement,body=document.body,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const get=(s,k)=>{try{return s().getItem(k)}catch(e){return null}},put=(s,k,v)=>{try{s().setItem(k,v)}catch(e){}},LS=()=>localStorage,SS=()=>sessionStorage;

const css=document.createElement("style");
css.textContent=`.snow-f,.snow-g,.snow-l,.snow-b{pointer-events:none;display:block;max-width:none}
.snow-f{position:fixed;inset:0;width:100%;height:100%;z-index:4}.snow-g{position:fixed;left:0;bottom:0;z-index:3}.snow-l{position:absolute;z-index:3}
.snow-b{position:fixed;left:0;top:0;z-index:2;will-change:transform}
.snow-t{position:fixed;right:20px;bottom:calc(var(--snow) + 12px);z-index:4;margin:0;font-size:14px;line-height:1.5;color:var(--mut);background:var(--bg);border:1px solid var(--ln);border-radius:2px;padding:4px 10px;pointer-events:none}
.sn .ls .snow-bt{all:unset;box-sizing:border-box;display:grid;place-items:center;width:44px;height:54px;margin:0 -12px 0 -8px;cursor:pointer;color:var(--mut)}
.sn .ls .snow-bt[aria-pressed=true],.sn .ls .snow-bt:hover{color:var(--ink)}
.sn .ls .snow-bt:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
.snow-bt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round}
html.snowing{scroll-padding-bottom:calc(var(--snow) + 8px)}html.snowing footer{border-bottom:var(--snow) solid transparent}html.snowing .home .cols{margin-top:42px}
html.snow-hold,html.snow-hold *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
@media print{.snow-f,.snow-g,.snow-l,.snow-b,.snow-t{display:none!important}}`;
document.head.append(css);
const bt=document.createElement("button");bt.type="button";bt.className="snow-bt";
bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+[0,60,120,180,240,300].map(a=>'<g transform="rotate('+a+' 12 12)"><path d="M12 12V2.5M12 6l-2.6-2M12 6l2.6-2"/></g>').join("")+"</svg>";
bar.append(bt);
const canvas=c=>{const e=document.createElement("canvas");e.className=c;e.setAttribute("aria-hidden","true");return e};

/* 纹理：N1 是大块起伏，N2 是细碎边缘，GR 是颗粒。都是 256×256，首尾相接 */
let N1,N2,GR;const noise=cell=>{const n=256/cell,g=Array.from({length:n*n},Math.random),o=new Float32Array(65536),sm=t=>t*t*(3-2*t);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=x/cell|0,j=y/cell|0,u=sm(x/cell-i),v=sm(y/cell-j),a=g[j*n+i],b=g[j*n+(i+1)%n],c=g[(j+1)%n*n+i],d=g[(j+1)%n*n+(i+1)%n];o[y*256+x]=(a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v}return o};
const tx=(t,x,y)=>t[((y|0)&255)*256+((x|0)&255)];

const COL=4,TILE=32,PAD=9;
let W=0,H=0,DP=1,Q=1,RMAX=34,C,chips=[],S=[],ground=null,flakes=[],bits=[],balls=[],on=false,raf=0,last=0,scroll=0,time=rnd(0,99),hold=null,push=null,at=null,calm=false,wait=null,swallow=false,tip=null,meas=0,age=0;
const fc=canvas("snow-f"),fx=fc.getContext("2d");

const colors=()=>{const m=(getComputedStyle(body).backgroundColor.match(/[\d.]+/g)||[255,255,255]).map(Number),dark=m[0]+m[1]+m[2]<380;
 C=dark?{chip:"#a9bbe2",lit:[226,233,247],sha:[172,187,220],rim:[236,241,251],edge:[142,157,195],a:.8}:{chip:"#a9bde2",lit:[255,255,255],sha:[226,234,249],rim:[214,225,245],edge:[205,218,242],a:1};
 /* 雪花是不规则的小碎片，先画成小图 */
 chips=[0,1,2,3].map(k=>{const s=document.createElement("canvas");s.width=s.height=32;const g=s.getContext("2d");g.translate(16,16);g.fillStyle=C.chip;for(const [x,y,a,b,r] of [[[-4,1,9,6,.4],[5,-3,6,5,0]],[[0,0,11,6,.1],[4,4,5,4,0]],[[-3,-3,7,7,0],[4,4,7,5,.8]],[[0,0,8,6,-.5],[-6,4,4,4,0]]][k]){g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()}return s});
 S.forEach(s=>s.dirty.fill(2));balls.forEach(b=>b.da=null)};

/* 雪面：h 是每 4 像素一列的雪高，pat 决定哪里堆成雪丘。el 为空的是窗口底部 */
const shape=n=>{const p=new Float32Array(n).fill(.2);for(let x=rnd(-60,60);x<n*COL+60;x+=rnd(100,230)){const a=rnd(.5,1),l=rnd(45,85),r=rnd(22,42);for(let i=0;i<n;i++){const u=i*COL-x;p[i]=Math.max(p[i],.2+a*.8*Math.exp(-u*u/(2*(u<0?l*l:r*r))))}}return p};
const surface=(el,x,w,cap)=>{const n=Math.ceil(w/COL)+1,s={el,x,w,cap,h:new Float32Array(n),pat:shape(n),hh:Math.ceil(cap*1.35+12),py:0,cv:canvas(el?"snow-l":"snow-g"),dirty:new Uint8Array(Math.ceil(w/TILE)).fill(2),k:Math.random()*256|0};
 for(let i=0;i<n;i++)s.h[i]=cap*s.pat[i]*(1-(1-START)*Math.exp(-age/GROW));const ch=s.hh+(el?PAD:0);s.cv.width=Math.round(w*Q);s.cv.height=Math.round(ch*Q);s.cv.style.width=w+"px";s.cv.style.height=ch+"px";s.cx=s.cv.getContext("2d");body.append(s.cv);return s};
const line=s=>s.el?s.py-scroll:H;
const high=(s,x)=>{const p=clamp(x/COL,0,s.h.length-1.001),i=p|0,v=s.h[i]+(s.h[i+1]-s.h[i])*(p-i);if(!s.el)return v;const t=Math.min(x,s.w-x)/22;return t<=0?0:t<1?v*Math.sqrt(t*(2-t)):v};
const mark=(s,a,b,v)=>{const i1=Math.min(s.dirty.length-1,b/TILE|0);for(let i=Math.max(0,a/TILE|0);i<=i1;i++)if(s.dirty[i]<v)s.dirty[i]=v};

/* 画一段雪：左侧受光是白的，右坡是淡蓝的阴影，交界处粗糙，带颗粒 */
const paint=(s,t)=>{const x0=t*TILE,x1=Math.min(s.w,x0+TILE),a=Math.round(x0*Q),w=Math.round(x1*Q)-a,hgt=s.cv.height;if(w<=0)return;const im=s.cx.createImageData(w,hgt),d=im.data,{lit:L,sha:D,rim:R}=C;
 const sl=new Float32Array(TILE+110);for(let i=0;i<sl.length;i++)sl[i]=(high(s,x0-16+i-8)-high(s,x0-16+i+8))/16;
 for(let i=0;i<w;i++){const X=(a+i)/Q,top=high(s,X);if(top<.7)continue;const y0=s.hh-top,y1=s.el?s.hh+Math.min(1,top/9)*(1.5+6.5*tx(N1,X*1.4+s.k,31)):s.hh+9;
  for(let j=Math.max(0,Math.floor((y0-1)*Q));j<hgt;j++){const Y=j/Q,cov=Math.min(1,(Y-y0)*Q+1)*Math.min(1,(y1-Y)*Q);if(cov<=0){if(Y>y1)break;continue}
   const dep=Y-y0,n1=tx(N1,X*.8+s.k,Y*1.1+s.k),n2=tx(N2,X*1.2,Y*1.2+s.k),g=tx(GR,a+i,j),z=clamp(X-x0+16+dep*1.1+(n2-.5)*8,0,sl.length-1)|0;
   const v=sl[z]*2.1+(n1-.5)*1.25+(n2-.5)*.32-.06,k=clamp(v*(sl[Math.min(z+7,sl.length-1)]>sl[z]-.004?10:2.4)+.5,0,1);const m=k*(.72+.5*(g-.3))+(1-k)*(Math.max(0,g-.42)*1.1)*clamp(.75+v*1.3,.12,1);
   const e=clamp(1.6-dep,0,1)*.6,o=(j*w+i)*4;for(let q=0;q<3;q++){const c=L[q]+(D[q]-L[q])*m;d[o+q]=c+(R[q]-c)*e}d[o+3]=255*cov}}
 s.cx.putImageData(im,a,0)};

const drawBall=b=>{if(b.da!==null&&Math.abs(b.a-b.da)<.07&&Math.abs(b.r-b.dr)<.3)return;b.da=b.a;b.dr=b.r;const q=DP,z=Math.round((RMAX+4)*2*q),im=b.cx.createImageData(z,z),d=im.data,{lit:L,sha:D,edge:E}=C,ca=Math.cos(b.a),sa=Math.sin(b.a),m=z/2;
 for(let j=0;j<z;j++)for(let i=0;i<z;i++){const u=(i+.5-m)/q,v=(j+.5-m)/q,l=Math.hypot(u,v);if(l>b.r+2)continue;const p=u*ca+v*sa,w=v*ca-u*sa,n=tx(N2,p*1.3+b.k,w*1.3+90),t=Math.atan2(w,p),R=b.r*(1+.02*Math.sin(3*t+b.k)+.014*Math.sin(5*t));
  const cov=clamp((R-l)*q+.5,0,1);if(!cov)continue;const s=(u*.8+v*.42)/b.r,g=tx(GR,p*q+b.k,w*q+40),k=clamp((s-.5+(n-.5)*.42)*8,0,1),sp=clamp(tx(N1,p*3+b.k,w*3)*3-1.9,0,.13);
  const c=k*(.75+.5*(g-.3))+(1-k)*(Math.max(0,g-.45)*.9*clamp(.7+s,.15,1)+sp),e=clamp(1.8-(R-l),0,1)*clamp(.5+s*.45,.28,.95),o=(j*z+i)*4;for(let x=0;x<3;x++){const y=L[x]+(D[x]-L[x])*c;d[o+x]=y+(E[x]-y)*e}d[o+3]=255*cov}
 b.cx.putImageData(im,0,0)};
const newBall=(x,y,r)=>{const b={x,y,r,a:rnd(0,6),k:Math.random()*256|0,vx:0,vy:0,top:y,base:null,dx:0,page:false,cv:canvas("snow-b"),da:null};const z=(RMAX+4)*2;b.cv.width=b.cv.height=Math.round(z*DP);b.cv.style.width=b.cv.style.height=z+"px";b.cx=b.cv.getContext("2d");body.append(b.cv);balls.push(b);return b};
const kill=b=>{b.cv.remove();balls=balls.filter(c=>c!==b);balls.forEach(c=>{if(c.base===b)c.base=null})};
const place=b=>{const m=RMAX+4;b.cv.style.position=b.page?"absolute":"fixed";b.cv.style.transform="translate("+(b.x-m).toFixed(1)+"px,"+(b.y-m+(b.page?scroll:0)).toFixed(1)+"px)"};

const flake=top=>{const d=Math.random();return{x:rnd(0,W),y:top?rnd(-30,-4):rnd(-10,H),r:1.5+d*d*2.6,v:26+d*40,p:rnd(0,7),q:rnd(.4,1),m:rnd(3,9),g:rnd(0,6),w:rnd(-.8,.8),c:Math.random()*4|0,l:Math.random()<.45}};
const drop=(s,x,area)=>{const c=x/COL,n=s.h.length;for(let i=Math.max(0,Math.ceil(c-6));i<=Math.min(n-1,c+6);i++){const m=s.cap*s.pat[i];if(s.h[i]<m)s.h[i]=Math.min(m,s.h[i]+area*Math.exp(-((i-c)**2)/9)/21.3*clamp((1-s.h[i]/m)*2,0,1))}mark(s,x-28,x+28,1)};
const spray=(x,y,n,vx)=>{for(let i=0;i<n&&bits.length<40;i++)bits.push({x:x+rnd(-12,12),y:y+rnd(-8,4),vx:vx*.35+rnd(-90,90),vy:rnd(-210,-40),r:rnd(1.3,3.2),c:Math.random()*4|0,g:rnd(0,6)})};

/* 雪球碰到的雪被卷走，一部分让雪球变大，其余溅开 */
const carve=(s,b,part)=>{const y=line(s),n=s.h.length;let got=0;for(let i=Math.max(0,Math.ceil((b.x-b.r-s.x)/COL));i<=Math.min(n-1,(b.x+b.r-s.x)/COL);i++){const u=s.x+i*COL-b.x,q=Math.sqrt(Math.max(0,b.r*b.r-u*u));if(b.y-q>y||b.y+q<y-s.h[i])continue;const t=(s.h[i]-Math.max(0,y-b.y-q))*part;if(t>0){s.h[i]-=t;got+=t*COL}}
 if(got>.5){mark(s,b.x-s.x-b.r-70,b.x-s.x+b.r+12,2);b.r=Math.min(RMAX,b.r+.9,Math.sqrt(b.r*b.r+got*.45/Math.PI))}return got};
const settle=(s,dt)=>{const h=s.h,m=COL*1.15,q=dt/GROW;if((s.t=(s.t||0)+dt)>1.5){s.t=0;mark(s,0,s.w,1)}for(let i=0;i<h.length;i++){const d=s.cap*s.pat[i]-h[i];if(d>0)h[i]+=d*q}for(let i=1;i<h.length-1;i++){const c=h[i-1]+h[i+1]-2*h[i];if(c>.35||c<-.35){h[i]+=c*.12;mark(s,i*COL-50,i*COL+8,1)}}for(let i=0;i<h.length-1;i++){const d=h[i+1]-h[i],a=Math.abs(d);if(a>m){const e=(a-m)*.22*Math.sign(d);h[i]+=e;h[i+1]-=e;if(a-m>.3)mark(s,i*COL-60,i*COL+8,2)}}};

/* 摔散：碎雪先溅起来，再像雪花一样慢慢飘落。叠在上面的雪球失去支撑，也一起掉 */
const smash=b=>{const n=Math.round(clamp(b.r*1.2,14,40)),area=Math.PI*b.r*b.r*KEEP/n;b.dead=true;for(let i=0;i<n;i++){const a=rnd(-Math.PI,0),v=rnd(50,330),q=b.r*Math.sqrt(Math.random());bits.push({x:b.x+Math.cos(a*2)*q,y:b.y+Math.sin(a*2)*q*.8,vx:Math.cos(a)*v+b.vx*.3,vy:Math.sin(a)*v*.8,r:rnd(1.5,4),c:Math.random()*4|0,g:rnd(0,6),area,v:rnd(30,64),p:rnd(0,7)})}
 balls.forEach(c=>{if(c.base===b){c.base=null;c.vx=b.vx;c.vy=b.vy*.3;c.top=b.top}})};
const rider=b=>balls.some(c=>c.base===b),below=(c,b)=>{for(let k=c;k;k=k.base)if(k===b)return true;return false};
const inX=(s,x)=>x>=s.x&&x<=s.x+s.w;
const held=b=>!!(hold&&hold.b===b||push&&push.b===b);
/* 鼠标离开积雪，雪球就带着惯性自己滚 */
const letGo=()=>{const b=push.b;push=null;b.vx=clamp(b.vx,-260,260);b.vy=0;b.top=b.y};
const moveBall=(b,dt)=>{const x0=b.x,y0=b.y,to=hold&&hold.b===b?hold:push&&push.b===b?push:null;let sup=null;
 if(to){const k=1-Math.exp(-dt*18);b.x+=(to.x-b.x)*k;b.y+=(to.y-b.y)*k;b.x=clamp(b.x,b.r,W-b.r);
  for(const s of S){if(!inX(s,b.x))continue;const y=line(s),lim=y-b.r*.88;if(b.y>lim&&(!s.el||(y0<=y&&to.y<y+16)))b.y=lim;
   const X=b.x,n=clamp(Math.ceil(Math.abs(X-x0)/b.r),1,8);let got=0;for(let j=1;j<=n;j++){b.x=x0+(X-x0)*j/n;got+=carve(s,b,1)}b.x=X;if(got>.5){sup=s;if(Math.random()<got/160)spray(b.x+Math.sign(b.x-x0)*b.r*.7,y-6,Math.min(3,1+got/120),b.vx)}else if(b.y>=lim-3&&b.y<y)sup=s}
  b.vx+=((b.x-x0)/dt-b.vx)*.3;b.vy+=((b.y-y0)/dt-b.vy)*.3;b.page=to===push&&!!push.s.el;if(sup)b.a+=(b.x-x0)/b.r;return}
 b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.top=Math.min(b.top,b.y);
 /* 落在另一个雪球上面就粘住，叠起来 */
 if(b.vy>0)for(const c of balls)if(c!==b&&!below(c,b)&&!rider(c)&&!held(c)&&b.y<c.y&&Math.abs(b.x-c.x)<c.r*.75&&Math.hypot(b.x-c.x,b.y-c.y)<(b.r+c.r)*.93){if(b.y-b.top>FALL)return smash(b);b.base=c;b.dx=(b.x-c.x)*.5;b.vx=b.vy=0;b.page=c.page;return}
 if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*.3}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)*.3}
 if(b.vy>0)for(const s of S){if(!inX(s,b.x))continue;const rest=line(s)-high(s,b.x-s.x)-b.r*.8;if(y0<=rest+10&&b.y>=rest){sup=s;b.y=rest;if(b.y-b.top>FALL)return smash(b);b.top=b.y;if(b.vy>300){spray(b.x,rest+b.r*.8,Math.min(8,b.vy/120),0);b.vy*=-.2}else b.vy=0;break}}
 b.page=!(sup&&!sup.el);
 if(sup){const u=b.x-sup.x,e=b.r*.6,sl=clamp((high(sup,u-e)-high(sup,u+e))/(2*e),-.7,.7);if(Math.abs(sl)>.12||Math.abs(b.vx)>8)b.vx+=sl*520*dt;b.vx*=Math.exp(-1.15*dt);if(Math.abs(b.vx)<7&&Math.abs(sl)<.2)b.vx=0;const d=b.x-x0;b.a+=d/b.r;if(Math.abs(d)>.2)carve(sup,b,Math.min(1,Math.abs(d)/b.r*.9))}
 else if(b.y>H+500)b.dead=true};
const step=dt=>{time+=dt;age+=dt;const wind=5*Math.sin(time*.13)+3*Math.sin(time*.31+1);
 for(let n=0;n<flakes.length;n++){const f=flakes[n],y0=f.y;f.y+=f.v*dt;f.x+=(wind+f.m*Math.cos(time*f.q+f.p))*dt;f.g+=f.w*dt;let gone=f.y>H+8||f.x<-20||f.x>W+20;
  for(const s of S){if(gone)break;if(s.el&&!f.l||!inX(s,f.x))continue;const y=line(s)-high(s,f.x-s.x);if(y0<y+4&&f.y>=y){drop(s,f.x-s.x,s.el?52:40);gone=true}}
  if(!gone)for(const b of balls)if((f.x-b.x)**2+(f.y-b.y)**2<b.r*b.r*.8){gone=true;break}
  if(gone)flakes[n]=flake(true)}
 bits=bits.filter(p=>{if(p.area){const k=1-Math.exp(-dt*3.2);p.vx+=((wind+9*Math.cos(time*.8+p.p))-p.vx)*k;p.vy+=(p.v-p.vy)*k;p.g+=dt*.6}else p.vy+=700*dt;p.x+=p.vx*dt;const y0=p.y;p.y+=p.vy*dt;if(p.vy>0)for(const s of S)if(inX(s,p.x)){const y=line(s)-high(s,p.x-s.x);if(y0<=y+2&&p.y>y){if(p.area)drop(s,p.x-s.x,p.area);return false}}return p.y<=H+4});
 S.forEach(s=>settle(s,dt));
 if(push){const {b,s}=push;if(b.dead||!S.includes(s))push=null;else if(!near(s,push.x,push.py,b.r))letGo();else push.y=line(s)-b.r*.88}
 for(const b of balls)if(!b.base)moveBall(b,dt);balls.filter(b=>b.dead).forEach(kill);
 for(const b of balls)for(const c of balls){if(b===c||b.base||c.base||Math.abs(b.y-c.y)>(b.r+c.r)*.55||b.x>c.x)continue;const o=(b.r+c.r)*.96-(c.x-b.x);if(o<=0)continue;if(push&&(push.b===b&&rider(c)||push.b===c&&rider(b))){push.b.vx=0;letGo();calm=true}const hb=held(b),hc=held(c),kb=hb?0:hc?1:.5;b.x-=o*kb;c.x+=o*(1-kb);b.a-=o*kb/b.r;c.a+=o*(1-kb)/c.r;const v=(b.vx+c.vx)/2;if(b.vx>c.vx){if(!hb)b.vx=v;if(!hc)c.vx=hb?b.vx:v}}
 for(let n=0;n<3;n++)for(const b of balls)if(b.base){const d=(b.r+b.base.r)*.86;b.dx=clamp(b.dx,-d*.22,d*.22);b.x=b.base.x+b.dx;b.y=b.base.y-Math.sqrt(d*d-b.dx*b.dx);b.page=b.base.page}};
const chip=(p,a)=>{fx.globalAlpha=a;fx.setTransform(DP*Math.cos(p.g),DP*Math.sin(p.g),-DP*Math.sin(p.g),DP*Math.cos(p.g),p.x*DP,p.y*DP);fx.drawImage(chips[p.c],-p.r*1.3,-p.r*1.3,p.r*2.6,p.r*2.6)};
const draw=()=>{fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fc.width,fc.height);for(const f of flakes)chip(f,C.a);for(const p of bits)chip(p,C.a);
 let soft=3;for(const s of S){const y=line(s);if(y<-20||y-s.hh>H+20)continue;const D=s.dirty;for(let i=0;i<D.length;i++)if(D[i]===2){paint(s,i);D[i]=0}for(let n=0;n<D.length&&soft>0;n++){s.next=((s.next||0)+1)%D.length;if(D[s.next]){paint(s,s.next);D[s.next]=0;soft--}}}
 for(const b of balls){place(b);if(b.y>-60&&b.y<H+60)drawBall(b)}};
const loop=t=>{if(!on)return;raf=requestAnimationFrame(loop);const dt=clamp((t-last)/1000,.001,.034);last=t;if(t-meas>1000){meas=t;measure()}const y=scrollY;if(y!==scroll){balls.forEach(b=>{if(b.page&&!b.base){b.y-=y-scroll;b.top-=y-scroll}});scroll=y}step(dt);draw()};

/* 每秒核对一次位置：图片加载、展开论文都会让页面变长 */
const measure=()=>{if(!on)return;const w=root.clientWidth,k=innerHeight;
 if(w!==W||k!==H){H=k;fc.width=w*DP;fc.height=k*DP;if(w!==W){const small=w<640,o=ground;balls.forEach(b=>{b.x*=w/(W||w)});W=w;root.style.setProperty("--snow",(small?36:52)+"px");ground=surface(null,0,W,small?36:52);
   if(o){for(let i=0;i<ground.h.length;i++)ground.h[i]=o.h[Math.round(i/(ground.h.length-1)*(o.h.length-1))];o.cv.remove();S=S.filter(s=>s!==o)}S.push(ground)}
  const n=Math.round(clamp(W*H/11000,26,130));while(flakes.length<n)flakes.push(flake(false));flakes.length=n}
 const seen=new Set();for(const [q,cap] of LEDGES)for(const e of document.querySelectorAll(q)){if(e.offsetWidth<120||seen.has(e))continue;seen.add(e);const r=e.getBoundingClientRect(),x=Math.round(r.left),wd=Math.round(r.width),py=r.top+scrollY;let s=S.find(s=>s.el===e);
  if(s&&s.w!==wd){s.cv.remove();S=S.filter(t=>t!==s);s=null}if(!s){s=surface(e,x,wd,W<640?Math.round(cap*.8):cap);S.unshift(s)}
  if(s.x!==x||s.py!==py||!s.set){s.set=1;s.x=x;s.py=py;s.cv.style.left=x+"px";s.cv.style.top=py-s.hh+"px"}}
 S=S.filter(s=>!s.el||seen.has(s.el)||(s.cv.remove(),false))};
/* 换页时窗口底部的雪和雪球接着上一页 */
const save=()=>{if(!on||!ground)return;const g=ground,L=balls.filter(b=>!b.page&&!(hold&&hold.b===b));put(SS,SAVE,JSON.stringify({t:Math.round(age),p:Array.from(g.pat,v=>+v.toFixed(2)),h:Array.from(g.h,v=>+v.toFixed(1)),b:L.map(b=>[+b.x.toFixed(),+(H-b.y).toFixed(),+b.r.toFixed(1),L.indexOf(b.base),+b.dx.toFixed(1)])}))};
const load=()=>{try{const s=JSON.parse(get(SS,SAVE));if(!s||s.h.length!==ground.h.length)return;ground.pat.set(s.p);for(let i=0;i<s.h.length;i++)ground.h[i]=Math.min(s.h[i],ground.cap*s.p[i]);const L=s.b.map(v=>newBall(v[0],H-v[1],Math.min(v[2],RMAX)));s.b.forEach((v,i)=>{if(v[3]>=0){L[i].base=L[v[3]];L[i].dx=v[4]}})}catch(e){}};

/* 按住可以把雪球拿起来、叠起来。链接和按钮优先。触屏上横着划是滚雪球，竖着划仍然是滚动页面 */
const ballAt=(x,y)=>{let k=null;for(const b of balls)if(Math.hypot(b.x-x,b.y-y)<b.r+5&&(!k||b.y<k.y))k=b;return k};
const snowAt=(x,y)=>S.some(s=>{if(!inX(s,x))return false;const g=high(s,x-s.x),l=line(s);return g>3&&y>l-g-4&&y<l+6});
const near=(s,x,y,r)=>{const l=line(s);return inX(s,x)&&y<l+12&&y>l-Math.max(high(s,x-s.x),r*2)-14};
/* 扫掉的雪溅起几片就没了，不会变回积雪 */
const sweep=(s,x,vx)=>{let got=0;for(let i=Math.max(0,Math.ceil((x-SWEEP-s.x)/COL));i<=Math.min(s.h.length-1,(x+SWEEP-s.x)/COL);i++){const u=(s.x+i*COL-x)/SWEEP,t=s.h[i]*(1-u*u);s.h[i]-=t;got+=t*COL}
 if(got>2){mark(s,x-s.x-SWEEP-70,x-s.x+SWEEP+12,2);spray(x,line(s)-6,Math.min(6,Math.ceil(got/90)),vx)}};
/* 推着走：碰到单个雪球就接着滚它，否则从积雪里滚一个新的。叠好的雪球不会被碰倒 */
const roll=(b,s,x,ex,ey)=>{if(b){if(b.base||rider(b))return false;s=S.find(s=>inX(s,b.x)&&b.y<line(s)+2&&b.y>line(s)-high(s,b.x-s.x)-b.r-6)}if(!s||!near(s,ex,ey,b?b.r:9))return false;
 if(!b){if(balls.length>=MAXB){const o=balls.find(c=>!c.dead&&!c.base&&!rider(c));if(!o)return false;smash(o)}b=newBall(x,line(s)-8,9)}push={b,s,x:ex,y:line(s)-b.r*.88,py:ey};put(LS,TIP,"1");return true};
const hover=(x,y)=>{if(push){push.x=x;push.py=y;at=[x,y];return}if(!at){at=[x,y];return}const [x0,y0]=at,dx=x-x0,dy=y-y0,d=Math.hypot(dx,dy);if(d<8)return;at=[x,y];
 const n=Math.ceil(d/8),flat=Math.abs(dx)>Math.abs(dy)*1.3;let hit=false;for(let i=1;i<=n;i++){const X=x0+dx*i/n,Y=y0+dy*i/n,b=ballAt(X,Y),s=S.find(s=>{const g=high(s,X-s.x),l=line(s);return inX(s,X)&&g>2&&Y>l-g-4&&Y<l+8});if(!b&&!s)continue;hit=true;if(calm)continue;if(flat&&roll(b,s,X,x,y))return;if(!b)sweep(s,X,dx*6)}
 if(!hit)calm=false};
const leave=e=>{if(e.relatedTarget||e.pointerType!=="mouse")return;if(!e.buttons&&!hold)hover(e.clientX,e.clientY);if(push)letGo();at=null};
const free=e=>!(e.target.closest&&e.target.closest("a,button,input,textarea,select,summary,label"));
const grab=(b,e)=>{push=null;b.base=null;b.page=false;hold={b,id:e.pointerId,x:e.clientX,y:e.clientY};root.classList.add("snow-hold");put(LS,TIP,"1");if(tip){tip.remove();tip=null}};
const scoop=e=>{if(balls.length>8)kill(balls.find(b=>!b.base&&!rider(b))||balls[0]);grab(newBall(e.clientX,e.clientY,9),e)};
const down=e=>{swallow=false;if(hold||e.button>0)return;const b=ballAt(e.clientX,e.clientY);if(b){grab(b,e);swallow=true}else if([0,-34,34].some(d=>snowAt(e.clientX+d,e.clientY))&&free(e)){if(e.pointerType==="touch")wait={x:e.clientX,y:e.clientY,id:e.pointerId};else{scoop(e);swallow=true}}};
const move=e=>{if(hold){if(e.pointerId===hold.id){hold.x=e.clientX;hold.y=e.clientY}}else if(e.pointerType==="mouse"){if(e.buttons){if(push)letGo();at=null}else hover(e.clientX,e.clientY);const c=ballAt(e.clientX,e.clientY)?"grab":"";if(root.style.cursor!==c)root.style.cursor=c}};
const up=e=>{wait=null;if(!hold||e.pointerId!==hold.id)return;const b=hold.b;b.vx=clamp(b.vx,-700,700);b.vy=clamp(b.vy,-700,500);b.top=b.y;b.page=true;hold=at=null;calm=true;root.classList.remove("snow-hold")};
const stop=e=>{if(hold&&e.cancelable)e.preventDefault()};
const tmove=e=>{if(wait){const t=e.touches[0],w=wait,dx=Math.abs(t.clientX-w.x),dy=Math.abs(t.clientY-w.y);if(dx+dy<3){return}wait=null;if(dx>dy)scoop({clientX:t.clientX,clientY:t.clientY,pointerId:w.id})}stop(e)};
const click=e=>{if(swallow){swallow=false;e.preventDefault();e.stopPropagation()}};
const EV=[["pointerdown",down],["pointermove",move],["pointerup",up],["pointercancel",up],["pointerout",leave],["mousedown",stop],["touchstart",stop],["touchmove",tmove],["dragstart",stop],["click",click]];

const label=()=>{bt.setAttribute("aria-pressed",on);bt.setAttribute("aria-label","下雪效果");bt.title=on?"停止下雪":"开始下雪"};
const start=()=>{if(on)return;on=true;if(!N1){N1=noise(32);N2=noise(4);GR=noise(2).map(v=>v*.62+Math.random()*.38)}DP=Math.min(devicePixelRatio||1,2);Q=Math.min(DP,1.5);RMAX=root.clientWidth<640?26:34;root.classList.add("snowing");body.append(fc);colors();scroll=scrollY;try{age=JSON.parse(get(SS,SAVE)).t||0}catch(e){age=0}measure();load();EV.forEach(([n,f])=>addEventListener(n,f,{capture:true,passive:false}));last=performance.now();raf=requestAnimationFrame(loop);label();
 if(!get(LS,TIP)){tip=document.createElement("p");tip.className="snow-t";tip.textContent=matchMedia("(hover:hover)").matches?"鼠标顺着积雪滑，会滚出雪球；横穿过去，雪就扫掉了":"按住积雪横着划，可以滚雪球，也可以叠起来";body.append(tip);setTimeout(()=>{if(tip){tip.remove();tip=null}},12000)}};
const end=()=>{save();on=false;cancelAnimationFrame(raf);EV.forEach(([n,f])=>removeEventListener(n,f,{capture:true}));fc.remove();S.forEach(s=>s.cv.remove());balls.forEach(b=>b.cv.remove());if(tip)tip.remove();S=[];balls=[];flakes=[];bits=[];ground=tip=hold=push=at=wait=null;W=H=0;root.classList.remove("snowing","snow-hold");root.style.cursor="";label()};
bt.onclick=()=>{on?end():start();put(LS,KEY,on?"1":"0")};
addEventListener("pagehide",save);addEventListener("resize",()=>measure());
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>on&&colors());
label();
/* 系统设置了“减少动态效果”时默认不下雪，按按钮可以打开 */
const v=get(LS,KEY);if(v?v==="1":!matchMedia("(prefers-reduced-motion:reduce)").matches)start();
})();
