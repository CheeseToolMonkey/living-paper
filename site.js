/* 版本检查：version.txt 和本文件网址里的 v 不同，说明浏览器用了缓存的旧页面，取回新页面后刷新一次 */
(()=>{const s=document.currentScript,v=s&&new URL(s.src).searchParams.get("v");
fetch("version.txt",{cache:"no-store"}).then(r=>r.ok?r.text():"").then(async t=>{t=t.trim();
 if(!/^[\w-]{1,20}$/.test(t)||t===v||sessionStorage.getItem("kb_ver")===t)return;
 sessionStorage.setItem("kb_ver",t);
 await Promise.all(["./","index.html","writing.html","record.html","write.html"].map(u=>fetch(u,{cache:"reload"}).catch(()=>{})));
 location.reload()}).catch(()=>{})})();
/* 各页面共用：日期、数据、Markdown */
const KB=(()=>{
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=iso(new Date());
const md=s=>+s.slice(5,7)+"月"+ +s.slice(8,10)+"日";
const CAT={hsr:"高铁通信",air:"空天地与卫星",sys:"系统与方法"};
const LOG=window.LOG||{papers:[],notes:[]},T=window.TOPICS||[],W=window.WRITING||[];
/* P 只有已经完成学习的论文，按完成日期倒序；题目等信息以论文清单为准 */
const P=(LOG.papers||[]).map(p=>({...p,...(window.CATALOG||[]).find(c=>c.id===p.id)})).sort((a,b)=>b.date.localeCompare(a.date));
/* U 是待读：清单和手动添加的论文里，还没有记为完成学习的 */
const U=[...(window.CATALOG||[]),...(LOG.extra||[])].filter(c=>!P.some(p=>p.id===c.id));
const paper=id=>P.find(p=>p.id===id)||U.find(p=>p.id===id),topic=id=>T.find(t=>t.id===id)||W.find(t=>t.id===id);
/* 主题所在的页面 */
const th=t=>(W.includes(t)?"writing.html#":"record.html#")+t.id;
const url=u=>/^https:\/\//i.test(u||"")?u:"";
const notes=()=>[...LOG.notes].sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id),undefined,{numeric:true}));
const inl=s=>{const keep=[];const k=h=>"\u0001"+(keep.push(h)-1)+"\u0002";
 s=s.replace(/[\u0001\u0002]/g,"");
 s=s.replace(/`([^`]+)`/g,(_,c)=>k("<code>"+esc(c)+"</code>")).replace(/\$\$([^$]+)\$\$/g,(_,c)=>k('<span class="mx" data-d="1">'+esc(c)+"</span>")).replace(/\$([^$\n]+)\$/g,(_,c)=>k('<span class="mx">'+esc(c)+"</span>"));
 const ok=u=>/^https:\/\//i.test(u)||!/^[a-z][a-z0-9+.-]*:|^\/\//i.test(u);
 s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,(m,a,u)=>ok(u)?k('<img loading="lazy" src="'+esc(u)+'" alt="'+esc(a)+'">'):m).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,a,u)=>ok(u)?k('<a href="'+esc(u)+'">'+esc(a)+"</a>"):m);
 return esc(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\u0001(\d+)\u0002/g,(_,i)=>keep[i])};
const mark=src=>{const L=String(src||"").replace(/\r/g,"").split("\n");let h="",i=0;const li=/^\s*([-*]|\d+[.、])\s+/;
 const blk=l=>!l.trim()||/^#{1,6}\s/.test(l)||li.test(l)||/^>/.test(l)||/^```/.test(l)||/^\$\$/.test(l);
 while(i<L.length){const l=L[i];
  if(!l.trim()){i++;continue}
  if(/^```/.test(l)){let b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;h+="<pre><code>"+esc(b.join("\n"))+"</code></pre>";continue}
  if(/^\$\$/.test(l)){let b=l;while(!/\$\$\s*$/.test(b.slice(2))&&i+1<L.length)b+="\n"+L[++i];i++;h+="<div>"+inl(b)+"</div>";continue}
  if(/^#{1,6}\s/.test(l)){h+="<h4>"+inl(l.replace(/^#+\s/,""))+"</h4>";i++;continue}
  if(li.test(l)){const o=/^\s*\d/.test(l);let b="";while(i<L.length&&li.test(L[i])&&/^\s*\d/.test(L[i])===o)b+="<li>"+inl(L[i++].replace(li,""))+"</li>";h+=o?"<ol>"+b+"</ol>":"<ul>"+b+"</ul>";continue}
  if(/^>/.test(l)){let b=[];while(i<L.length&&/^>/.test(L[i]))b.push(inl(L[i++].replace(/^>\s?/,"")));h+="<blockquote>"+b.join("<br>")+"</blockquote>";continue}
  let b=[l];i++;while(i<L.length&&!blk(L[i]))b.push(L[i++]);h+="<p>"+inl(b.join("\n")).replace(/\n/g,"<br>")+"</p>"}
 return h};
/* 有公式时才加载 KaTeX */
let kt;const math=root=>{const m=[...root.querySelectorAll(".mx:not([data-ok])")];if(!m.length)return;
 kt=kt||new Promise((r,j)=>{const c=document.createElement("link");c.rel="stylesheet";c.href="vendor/katex/katex.min.css";document.head.append(c);const s=document.createElement("script");s.src="vendor/katex/katex.min.js";s.onload=r;s.onerror=j;document.head.append(s)});
 kt.then(()=>m.forEach(e=>{e.dataset.ok=1;katex.render(e.textContent,e,{throwOnError:false,displayMode:!!e.dataset.d})})).catch(()=>{})};
const plain=s=>String(s||"").replace(/```[\s\S]*?```/g," ").replace(/!\[[^\]]*\]\([^)]*\)/g," ").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/^#+\s.*$/gm," ").replace(/[*`>$]/g,"").replace(/\s+/g," ").trim();
return{esc,iso,today,md,CAT,P,U,T,W,th,url,LOG,paper,topic,notes,mark,math,plain}})();
