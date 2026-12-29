'use strict';
/* Ghép chữ AI trả về với từng từ máy nghe được, để giữ nguyên mốc giờ và biết chính xác AI đã đổi gì.
   AI chỉ được sửa từ nghe nhầm. Thêm lời, bớt lời hoặc đổi sang từ khác âm đều bị trả về lời gốc. */
const KHOP=(()=>{
const chuan=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}%]/gu,''),tran=s=>chuan(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
/* đưa về âm gần giống: những cặp hay nghe lẫn trong tiếng Việt */
const am=s=>tran(s).replace(/^nh/,'d').replace(/nh$/,'n').replace(/ngh/g,'ng').replace(/gh/g,'g').replace(/tr/g,'c').replace(/ch/g,'c').replace(/ph/g,'f').replace(/gi|[rz]/g,'d').replace(/x/g,'s').replace(/v/g,'d').replace(/[kq]/g,'c').replace(/y/g,'i').replace(/t$/,'c').replace(/ng$/,'n');
function lev(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
const giong=(a,b)=>{const f=(x,y)=>x||y?1-lev(x,y)/Math.max(x.length,y.length):0;return Math.max(f(tran(a),tran(b)),f(am(a),am(b)))};
const PHU=/(^|\s)(không|chưa|chẳng|chả|đừng|khỏi|hết)(?=\s|$)/iu,phu=s=>PHU.test(s.normalize('NFC').replace(/[^\p{L}\s]/gu,''));
const so=s=>(s.match(/\d+/g)||[]).join(' ');
/* cắt lời thành câu gốc để gửi AI: ngắt ở dấu câu, chỗ nghỉ, chữ hoa đầu câu */
function cat(W){const o=[];let c=[];W.forEach((w,i)=>{c.push(w);const n=W[i+1];if(!n||/[.!?…]$/.test(w.t)||n.s-w.e>.5||(c.length>=4&&/^\p{Lu}/u.test(n.t))||c.length>=24){o.push(c);c=[]}});return o}
const sach=s=>String(s).replace(/[\[\]|<>*]/g,'');
const viet=c=>c.map(w=>w.p<.55&&w.alt&&chuan(w.alt)!==chuan(w.t)?`[${sach(w.t)}|${sach(w.alt)}]`:sach(w.t)).join(' ');
/* W: từ gốc, dong: [{m,t:[từ],n:[đầu,số]}], ok: tập chữ người dùng đã khai (từ khoá, từ điển).
   Trả về [{m, words:[...]}]; từ bị AI đổi có sua:{g: chữ gốc, id}. */
function ghep(W,dong,ok=[]){
 const N=[];dong.forEach((d,di)=>d.t.forEach((t,i)=>N.push({t:sach(t),di,em:!!d.n&&i>=d.n[0]&&i<d.n[0]+d.n[1]})));const T=N.filter(x=>x.t),n=W.length,m=T.length,a=W.map(w=>w.t),G=.62;
 const c=new Float64Array((n+1)*(m+1)),b=new Uint8Array((n+1)*(m+1)),k=(i,j)=>i*(m+1)+j,memo=new Map(),gia=(x,y)=>{const q=x+'|'+y;if(!memo.has(q))memo.set(q,chuan(x)===chuan(y)?0:1.15-.95*giong(x,y));return memo.get(q)};
 for(let i=1;i<=n;i++){c[k(i,0)]=i*G;b[k(i,0)]=1}for(let j=1;j<=m;j++){c[k(0,j)]=j*G;b[k(0,j)]=2}
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const x=c[k(i-1,j-1)]+gia(a[i-1],T[j-1].t),y=c[k(i-1,j)]+G,z=c[k(i,j-1)]+G,v=Math.min(x,y,z);c[k(i,j)]=v;b[k(i,j)]=v===x?0:v===y?1:2}
 const op=[];for(let i=n,j=m;i||j;){const d=b[k(i,j)];if(d===0){op.push([i-1,j-1]);i--;j--}else if(d===1){op.push([i-1,-1]);i--}else{op.push([-1,j-1]);j--}}op.reverse();
 // khớp quá ít nghĩa là AI trả lời lạc đề hoặc bỏ mất cả đoạn: không dùng
 if(op.filter(([i,j])=>i>=0&&j>=0&&giong(a[i],T[j].t)>=.5).length<n*.6)throw Error('AI trả lời lệch với lời gốc');
 const out=[];let id=0,p=0;const giu=(w,t)=>out.push({...w,di:t?.di,em:t?.em});
 const khai=ok.map(chuan).filter(Boolean),bang=(i,j)=>chuan(W[i].t)===chuan(T[j].t);
 while(p<op.length){const[i,j]=op[p];
  if(i>=0&&j>=0&&bang(i,j)){giu({...W[i],t:out.length&&out.at(-1).di==null&&!/^\p{Lu}/u.test(W[i].t)?W[i].t+(T[j].t.match(/[.,!?;:…]+$/)?.[0]&&!/[.,!?;:…]$/.test(W[i].t)?T[j].t.match(/[.,!?;:…]+$/)[0]:''):T[j].t},T[j]);p++;continue}
  let q=p;while(q<op.length&&!(op[q][0]>=0&&op[q][1]>=0&&bang(...op[q])))q++;
  const khoi=op.slice(p,q),X=khoi.filter(o=>o[0]>=0).map(o=>W[o[0]]),Y=khoi.filter(o=>o[1]>=0).map(o=>T[o[1]]);p=q;
  if(!X.length)continue; // AI thêm lời: bỏ
  const doi=(X,Y)=>{const g=X.map(w=>w.t).join(' '),t=Y.map(y=>y.t).join(' '),ngo=X.some(w=>w.p<.55),dung=khai.some(z=>chuan(t)&&(z.includes(chuan(t))||chuan(t).includes(z))),alt=X.some(w=>w.alt&&chuan(w.alt)===chuan(t)),s=giong(g,t),cung=so(g)===so(t);if(X.some(w=>w.tay)||(phu(g)!==phu(t)&&!alt))return null; // từ người dùng đã tự sửa, và nghĩa phủ định, thì không để AI đụng
  
   if(X.length===1&&!alt&&/^(là|và|thì|mà|có|của|cái|nè|này|á|à|nha|với|ở|ra|vô|vào|cho|rồi)$/.test(chuan(g))&&tran(g)!==tran(t))return null;
   return Y.length&&(cung||alt)&&(alt||s>=(dung||ngo?.34:.5))?{g,s}:null};
  const dat=(X,Y,g)=>{const s=X[0].s,e=Math.max(X.at(-1).e,s+.05*Y.length),L=Y.reduce((z,y)=>z+y.t.length+1,0),v=++id;let z=s;Y.forEach((y,h)=>{const r=X.length===Y.length?X[h]:null,f=z+(e-s)*(y.t.length+1)/L,w={t:y.t,s:r?r.s:+z.toFixed(3),e:r?r.e:+f.toFixed(3),p:1,sua:{g,id:v},di:y.di,em:y.em};z=f;out.push(w)})};
  // cặp một đổi một xét riêng từng từ, chỗ lệch số từ xét cả cụm
  if(khoi.every(o=>o[0]>=0&&o[1]>=0))khoi.forEach(([i,j])=>{const x=[W[i]],y=[T[j]],r=doi(x,y);r?dat(x,y,r.g):giu(W[i],y[0])});
  else if(X.length<=5&&Math.abs(X.length-Y.length)<=2&&(X.length<Y.length+1||X.length<=Y.length+1)&&doi(X,Y)&&giong(X.map(w=>w.t).join(''),Y.map(y=>y.t).join(''))>=.72)dat(X,Y,X.map(w=>w.t).join(' '));
  else khoi.forEach(([i,j])=>{if(i<0)return;if(j<0)return giu(W[i]);const x=[W[i]],y=[T[j]],r=doi(x,y);r?dat(x,y,r.g):giu(W[i],y[0])})}
 // từ AI bỏ quên thì ở chung dòng với từ đứng trước, đầu đoạn thì với từ đứng sau
 for(let i=1;i<out.length;i++)if(out[i].di==null&&out[i-1].di!=null){const n=out[i+1],sau=/[.!?…]$/.test(out[i-1].t)||/^\p{Lu}/u.test(out[i].t)||(n&&out[i].s-out[i-1].e>n.s-out[i].e+.08);if(!sau||!n)out[i].di=out[i-1].di}for(let i=out.length-1;i>=0;i--)if(out[i].di==null)out[i].di=out[i+1]?.di??0;
 for(let i=1;i<out.length;i++)out[i].di=Math.max(out[i].di,out[i-1].di);
 const D=[];for(const w of out){let d=D.at(-1);if(!d||d.di!==w.di)D.push(d={di:w.di,m:dong[w.di]?.m??0,words:[]});const{di,em,...x}=w;delete x.em;delete x._;if(em)x.em=1;d.words.push(x)}
 return D}
/* chia lại dòng quá dài hoặc có chỗ nghỉ lớn ở giữa, gộp dòng một từ, dọn dấu câu cuối dòng */
function gon(D,mx,nhan){let o=[];for(const d of D){let c=[];const day=()=>{if(c.length)o.push({m:d.m,words:c});c=[]};d.words.forEach((w,i)=>{const n=d.words[i+1];c.push(w);if(n&&n.s-w.e>.6)day()});day()}
 o=o.flatMap(d=>{const f=x=>{if(x.length<=mx+1)return[x];let h=Math.ceil(x.length/2),g=-1;for(let i=Math.max(1,h-2);i<=Math.min(x.length-1,h+2);i++){const v=(x[i].s-x[i-1].e)-(x[i].em&&x[i-1].em?9:0)-(x[i].sua&&x[i].sua.id===x[i-1].sua?.id?9:0)+(/[,;:.!?]$/.test(x[i-1].t)?.4:0)-Math.abs(i-x.length/2)*.04;if(v>g||g===-1){g=v;h=i}}return[...f(x.slice(0,h)),...f(x.slice(h))]};return f(d.words).map(words=>({m:d.m,words}))});
 for(let i=o.length-1;i>0;i--){const a=o[i-1],b=o[i];if(b.words.length===1&&a.words.length<=mx&&b.words[0].s-a.words.at(-1).e<.3&&!/[.!?…]$/.test(a.words.at(-1).t)){a.words.push(...b.words);a.m=Math.max(a.m,b.m);o.splice(i,1)}}
 for(const d of o){d.words.forEach(w=>w.t=w.t.replace(/[.,;:…]+$/,'')||w.t);const e=d.words.map((w,i)=>w.em?i:-1).filter(i=>i>=0);d.words.forEach(w=>delete w.em);let L=e.length?[e[0]]:[];for(let i=1;i<e.length&&L.length<3&&e[i]===e[i-1]+1;i++)L.push(e[i]);if(L.length)L.forEach(i=>d.words[i].em=1);else nhan?.(d.words)}
 return o}
return{chuan,tran,giong,cat,viet,ghep,gon}})();
if(typeof module!=='undefined')module.exports=KHOP;
