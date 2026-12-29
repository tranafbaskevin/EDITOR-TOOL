'use strict';
/* Học style từ video đã edit và xuất sẵn (chữ nằm chết trong hình).
   AI xem hình chỉ cho biết có chữ gì, nằm ở đâu. Phông, màu, cỡ, viền thì tool tự đo trên điểm ảnh, vì AI đoán mấy thứ này hay sai. */
const HOC=(()=>{
const giua=(L,q=.5)=>{const s=[...L].sort((a,b)=>a-b);return s.length?s[Math.min(s.length-1,Math.floor(q*s.length))]:0};
const hex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),xa=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),sang=c=>c[0]*.3+c[1]*.59+c[2]*.11;
const demCo=(L,f)=>L.filter(f).length;
/* lúc nào nên chụp: ngay khi một cụm vừa nói xong, chữ hiện đủ nhất */
function luc(m,n){const T=[];if(m.words.length>8){const L=[];let c=0;m.words.forEach((w,i)=>{c++;const x=m.words[i+1],g=x?x.s-w.e:1;if(c>=2&&(g>.12||/[.,!?]$/.test(w.t)||c>=6)){L.push({t:Math.min(m.dur-.08,g>.12?w.e:w.s+(w.e-w.s)*.65),g});c=0}});for(let k=0;k<n;k++){const a=m.dur*k/n,b=m.dur*(k+1)/n,z=L.filter(x=>x.t>=a&&x.t<b&&!T.includes(x.t)).sort((p,q)=>q.g-p.g)[0];if(z)T.push(z.t)}}
 for(let k=0;T.length<Math.min(n,6)&&k<n;k++)T.push(m.dur*(k+.5)/n);return[...new Set(T)].sort((a,b)=>a-b)}
/* vẽ thử chữ bằng một phông, lấy vùng mực sát chữ */
const pc=new OffscreenCanvas(8,8),pg=pc.getContext('2d',{willReadFrequently:true});
function muc(font,t,cao){pg.font=cssF(font,100);const q=pg.measureText(t),a=q.actualBoundingBoxAscent,d=q.actualBoundingBoxDescent,l=q.actualBoundingBoxLeft,r=q.actualBoundingBoxRight,s=cao/(a+d);return{s:100*s,w:(l+r)*s,h:cao,l:l*s,a:a*s}}
/* độ khớp giữa nét chữ và hình: tương quan bội với cả ba màu, nên không cần biết trước màu chữ */
function khop(o,font,t,cao,dx,dy){const k=muc(font,t,cao),W=o.w,H=o.h;if(k.w>W*1.25)return null;pc.width=W;pc.height=H;pg.font=cssF(font,k.s);pg.fillStyle='#fff';const x=o.cx-k.w/2+dx,y=o.cy-k.h/2+dy;pg.fillText(t,x+k.l,y+k.a);const A=pg.getImageData(0,0,W,H).data,n=W*H;let m=0,mm=0,c0=0,c1=0,c2=0;for(let i=0,j=3;i<n;i++,j+=4){const v=A[j];if(!v)continue;m+=v;mm+=v*v;c0+=v*o.p[i*3];c1+=v*o.p[i*3+1];c2+=v*o.p[i*3+2]}const mu=m/n,va=mm/n-mu*mu;if(va<1)return null;const c=[c0/n,c1/n,c2/n],I=o.inv;let r=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)r+=c[i]*I[i][j]*c[j];return{r:r/va,k,x,y,A}}
function nghich(m){const[[a,b,c],[d,e,f],[g,h,i]]=m,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return[[e*i-f*h,c*h-b*i,b*f-c*e],[f*g-d*i,a*i-c*g,c*d-a*f],[d*h-e*g,b*g-a*h,a*e-b*d]].map(r=>r.map(v=>v/D))}
function catHinh(cv,b,lyy=.3){const[x0,y0,x1,y1]=b,bw=x1-x0,bh=y1-y0,k=Math.min(1.5,40/bh,300/bw),px=bh*.35,X=Math.max(0,x0-px),Y=Math.max(0,y0-bh*lyy),X1=Math.min(cv.width,x1+px),Y1=Math.min(cv.height,y1+bh*lyy),w=Math.max(8,Math.round((X1-X)*k)),h=Math.max(8,Math.round((Y1-Y)*k)),c=new OffscreenCanvas(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(cv,X,Y,X1-X,Y1-Y,0,0,w,h);const D=g.getImageData(0,0,w,h).data,n=w*h,p=new Float32Array(n*3),mu=[0,0,0];for(let i=0;i<n;i++)for(let j=0;j<3;j++)mu[j]+=(p[i*3+j]=D[i*4+j])/n;const S=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<n;i++){for(let j=0;j<3;j++)p[i*3+j]-=mu[j];for(let a=0;a<3;a++)for(let b=0;b<3;b++)S[a][b]+=p[i*3+a]*p[i*3+b]/n}for(let a=0;a<3;a++)S[a][a]+=25;return{w,h,p,mu,inv:nghich(S),cx:((x0+x1)/2-X)*k,cy:((y0+y1)/2-Y)*k,bh:bh*k,bw:bw*k,k,X,Y,D}}
/* khung AI chỉ hay lệch lên xuống tới cả một dòng: dò quanh đó bằng vài phông đại diện để biết chữ nằm đúng ở đâu */
function dinhVi(cv,g){const o=catHinh(cv,g.px,1.5),B=[];for(const f of['BeVietnamPro','Oswald','PlayfairDisplay','DancingScript','DelaGothicOne']){const w1=muc(f,g.text,o.bh).w,sw=Math.max(.6,Math.min(1.5,o.bw/w1));for(const s of new Set([.5,.65,.8,1,1.2,+sw.toFixed(2)])){const cao=o.bh*s,k=muc(f,g.text,cao);if(k.w>o.w)continue;const q=khop(o,f,g.text,cao,0,0);if(!q)continue;const X=[],Yy=[],V=[];let m=0,mm=0;for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x+=1){const v=q.A[(y*o.w+x)*4+3];if(v>40&&((x+y)&1)){X.push(x);Yy.push(y);V.push(v);m+=v;mm+=v*v}}const n=o.w*o.h/2,mu=m/n,va=mm/n-mu*mu,bx=Math.max(1,Math.round(o.bh*.1)),by=Math.max(1,Math.round(o.bh*.08)),mx=Math.round(o.bh*.6),my=Math.round(o.bh*1.4);
  for(let dy=-my;dy<=my;dy+=by)for(let dx=-mx;dx<=mx;dx+=bx){const c=[0,0,0];for(let i=0;i<V.length;i++){const x=X[i]+dx,y=Yy[i]+dy;if(x<0||y<0||x>=o.w||y>=o.h)continue;const j=(y*o.w+x)*3;c[0]+=V[i]*o.p[j];c[1]+=V[i]*o.p[j+1];c[2]+=V[i]*o.p[j+2]}let t=0;for(let a=0;a<3;a++)for(let b=0;b<3;b++)t+=c[a]*o.inv[a][b]*c[b]/n/n;t/=va;B.push({r:t,dx,dy,s,w:k.w})}}}
 B.sort((a,b)=>b.r-a.r);const b=B[0];if(!b||b.r<.08)return g.px;const x=o.X+(o.cx+b.dx)/o.k,y=o.Y+(o.cy+b.dy)/o.k,w=b.w/o.k,h=o.bh*b.s/o.k;return[x-w/2,y-h/2,x+w/2,y+h/2]}
/* thử mọi phông trên một cụm chữ */
function doPhong(cv,g){const o=catHinh(cv,g.px),R=[];for(const f in FONTS){let b=null;const thu=(s,dx,dy)=>{const q=khop(o,f,g.text,o.bh*s,dx,dy);if(q&&(!b||q.r>b.r))b={...q,s,dx,dy}};
  // cao theo khung, và cao theo bề ngang (khung AI vẽ hay lệch một chiều)
  const w1=muc(f,g.text,o.bh).w,sw=o.bw/w1;for(const s of new Set([.85,1,sw,(1+sw)/2].map(v=>+Math.max(.6,Math.min(1.5,v)).toFixed(2))))for(const dy of[-.1,0,.1])for(const dx of[-.1,0,.1])thu(s,dx*o.bh,dy*o.bh);if(!b)continue;
  for(const e of[.12,.06,.03]){const{s,dx,dy}=b;for(const a of[-1,0,1]){thu(s*(1+a*e),dx,dy);thu(s,dx+a*e*o.bh,dy);thu(s,dx,dy+a*e*o.bh)}thu(b.s,b.dx+e*o.bh*.5,b.dy);thu(b.s,b.dx-e*o.bh*.5,b.dy)}R.push({f,...b})}
 R.sort((a,b)=>b.r-a.r);return{o,R}}
/* màu chữ, viền, nền đo trên điểm ảnh khi đã biết nét chữ nằm đâu */
function doMau(o,q){const{w,h,D}=o,A=q.A,tr=[],du=[],vien=[],xaV=[];const y0=q.y,y1=q.y+q.k.h,al=(x,y)=>x<0||y<0||x>=w||y>=h?0:A[(y*w+x)*4+3];const R=Math.max(1,Math.round(q.k.h*.05)),R2=Math.max(3,Math.round(q.k.h*.2));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,c=[D[i],D[i+1],D[i+2]],a=A[i+3];if(a>250&&al(x-1,y)>200&&al(x+1,y)>200){const z=(y-y0)/(y1-y0);(z<.42?tr:z>.62?du:tr.length<0?tr:[]).push(c)}else if(a===0){let g=0,g2=0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){if(al(Math.round(x+u*(R+1)),Math.round(y+v*(R+1)))>200)g=1;if(al(Math.round(x+u*R2),Math.round(y+v*R2))>200)g2=1}if(g)vien.push(c);else if(!g2)xaV.push(c)}}
 const tv=L=>L.length?[0,1,2].map(j=>giua(L.map(c=>c[j]))):null,a=tv(tr)||tv(du)||[255,255,255],b=tv(du)||a,v=tv(vien),x=tv(xaV);
 return{c1:a,c2:b,vien:v,vienLech:v?giua(vien.map(c=>xa(c,v))):99,xa:x,vienDen:vien.length?demCo(vien,c=>sang(c)<60)/vien.length:0,xaDen:xaV.length?demCo(xaV,c=>sang(c)<60)/xaV.length:0,xaLech:x&&xaV.length?giua(xaV.map(c=>xa(c,x))):99}}
const sua=(t,loi)=>{const W=loi.split(/\s+/).filter(Boolean);return t.split(/\s+/).map(w=>{const b0=W.find(x=>KHOP.chuan(x)===KHOP.chuan(w))||W.find(x=>KHOP.tran(x)===KHOP.tran(w));if(!b0||!KHOP.tran(w))return w;let b=b0;b=b.replace(/[.,!?;:…]+$/,'');return w===w.toLocaleUpperCase('vi')&&/\p{L}/u.test(w)?b.toLocaleUpperCase('vi'):/^\p{Lu}/u.test(w)?b[0].toLocaleUpperCase('vi')+b.slice(1):b.toLocaleLowerCase('vi')}).join(' ')};
/* bao nhiêu phần chữ trong cụm có trong lời đang nói; tiêu đề cố định, biển hiệu thì không trùng */
const trung=(t,loi)=>{const A=t.split(/\s+/).map(KHOP.chuan).filter(Boolean),W=loi.split(/\s+/).filter(Boolean);return A.length?demCo(A,a=>W.some(w=>KHOP.giong(a,w)>.79))/A.length:0};
/* bỏ những chữ không phải phụ đề: tiêu đề đứng yên qua nhiều khung, chữ không ai nói, chữ nằm xa hàng phụ đề */
function loc(K){const cy=g=>(g.box[1]+g.box[3])/2,cx=g=>(g.box[0]+g.box[2])/2,A=K.flatMap((k,i)=>k.g.map(g=>({g,i,t:KHOP.tran(String(g.text)),cao:g.box[3]-g.box[1],co:!k.loi||trung(String(g.text),k.loi)>=.5}))).filter(a=>a.t&&a.cao>4&&a.g.box[2]-a.g.box[0]>8);
 const yen=a=>A.some(b=>b.i!==a.i&&Math.abs(K[a.i].t-K[b.i].t)>.8&&KHOP.giong(a.t,b.t)>.8&&a.t.length>3&&Math.abs(cy(a.g)-cy(b.g))<a.cao*.6&&Math.abs(cx(a.g)-cx(b.g))<40&&A.filter(x=>x.i===a.i).length>1);
 let L=A.filter(a=>a.co&&!yen(a));if(!L.length)L=A.filter(a=>a.co);const m=giua(L.map(a=>cy(a.g)));L=L.filter(a=>Math.abs(cy(a.g)-m)<150);
 L=L.filter(a=>!L.some(b=>b!==a&&b.i===a.i&&b.t.length>a.t.length&&b.t.includes(a.t)&&cx(a.g)>b.g.box[0]&&cx(a.g)<b.g.box[2]&&Math.abs(cy(a.g)-cy(b.g))<b.cao*.7));
 return K.map((k,i)=>({...k,g:L.filter(a=>a.i===i).map(a=>a.g)})).filter(k=>k.g.length)}
/* phân tích một khung hình */
function phan(cv,groups,loi,noi){const G=groups.map(g=>{const b=g.box,px=[b[0]*cv.width/1000,b[1]*cv.height/1000,b[2]*cv.width/1000,b[3]*cv.height/1000];return{...g,text:sua(String(g.text).trim().slice(0,60),loi),px}}).filter(g=>g.text&&g.px[2]-g.px[0]>8&&g.px[3]-g.px[1]>8&&g.px);if(!G.length)return null;
 for(const g of G){g.ai=g.px;g.px=dinhVi(cv,g);const d=doPhong(cv,g);if(!d.R.length)continue;g.R=d.R;g.q=d.R[0];g.m=doMau(d.o,g.q);g.co=g.q.k.s/d.o.k*1/FONTS[g.q.f][2];const k=d.o.k;g.px=[d.o.X+g.q.x/k,d.o.Y+g.q.y/k,d.o.X+(g.q.x+g.q.k.w)/k,d.o.Y+(g.q.y+g.q.k.h)/k]}
 // hai cụm dò trúng cùng một chỗ: cụm khớp kém hơn là dò nhầm, trả về khung AI chỉ và không lấy số đo
 for(const a of G)for(const b of G)if(a!==b&&a.q&&b.q&&!b.hong&&a.q.r<=b.q.r&&!a.hong){const w=Math.min(a.px[2],b.px[2])-Math.max(a.px[0],b.px[0]),h=Math.min(a.px[3],b.px[3])-Math.max(a.px[1],b.px[1]),s=Math.min((a.px[2]-a.px[0])*(a.px[3]-a.px[1]),(b.px[2]-b.px[0])*(b.px[3]-b.px[1]));if(w>0&&h>0&&w*h>s*.4){a.hong=1;a.co*=(a.ai[3]-a.ai[1])/(a.px[3]-a.px[1]);a.px=a.ai;a.q.r=Math.min(a.q.r,.16)}}
 let L=G.filter(g=>g.q&&g.q.r>.15);if(!L.length)return null;const x0=Math.min(...L.map(g=>g.px[0])),x1=Math.max(...L.map(g=>g.px[2])),y0=Math.min(...L.map(g=>g.px[1])),y1=Math.max(...L.map(g=>g.px[3]));
 return{cv,L,noi,hop:[x0,y0,x1,y1],tu:L.reduce((n,g)=>n+g.text.split(/\s+/).length,0),khop:giua(L.map(g=>g.q.r))}}
/* gộp mọi khung hình thành một style */
function bau(L,k){const d=new Map();for(const g of L){const t=g.q.r;for(const x of g.R)d.set(x.f,(d.get(x.f)||0)+(g.font==='script'&&FONTS[x.f][1]==='s'?1.3:g.font==='serif'&&/Playfair|Cormorant|Yeseva|Prata/.test(x.f)?1.2:1)*x.r/t*t*t*Math.min(12,g.text.length))}return[...d].sort((a,b)=>b[1]-a[1])}
const mauChung=(L,Q)=>{/* màu xuất hiện nhiều nhất; Q: độ đáng tin của từng cụm */let b=L[0],n=-1;for(const c of L){const k=L.reduce((t,x,i)=>t+(xa(x,c)<48?Q?Q[i]:1:0),0);if(k>n){n=k;b=c}}const N=L.filter(x=>xa(x,b)<48);return{c:[0,1,2].map(j=>giua(N.map(x=>x[j]))),ti:N.length/L.length}};
const VT=new Set('sans condensed wide rounded serif script'.split(' '));
function gop(F,W,H){const F0=F;/* cụm khớp nét kém thì đo màu và phông cũng sai: chỉ đo trên cụm tốt, còn cách xếp thì xét đủ */const rs=F.flatMap(f=>f.L.map(g=>g.q.r)).sort((a,b)=>b-a),ng=Math.max(Math.min(.4,(rs[Math.min(rs.length-1,5)]||0)*.75),(rs[1]||0)*.5),tot=L=>{const T=L.filter(g=>g.q.r>=ng);return T.length?T:L};const u=Math.min(W,H)*.092,k=F[0].cv.width/W;
 // bỏ khung nằm lệch hẳn chỗ thường có chữ (tiêu đề cố định, biển hiệu)
 const cy=giua(F.map(f=>(f.hop[1]+f.hop[3])/2));F=F.filter(f=>Math.abs((f.hop[1]+f.hop[3])/2-cy)<f.cv.height*.2);
 const cungDong=(a,b)=>Math.min(a.px[3],b.px[3])-Math.max(a.px[1],b.px[1])>.55*Math.min(a.px[3]-a.px[1],b.px[3]-b.px[1]);
 // tách chữ to, chữ nhỏ: chia cỡ của mọi cụm thành hai nhóm
 // chỉ tin khi thấy hai cỡ nằm cùng một khung hình; nếu không có khung nào như vậy thì mới chia theo cả video
 {const doi=F.map(f=>{const C=f.L.filter(g=>g.q.r>=Math.max(.2,ng*.8)).map(g=>g.co);return C.length>1?[Math.min(...C),Math.max(...C)]:null}).filter(Boolean),lech=doi.filter(([a,b])=>b/a>1.28);let hai=lech.length>=2&&lech.length>=doi.length*.5,m=0;
  if(hai)m=giua(lech.map(([a,b])=>Math.log(a*b)/2));
  else if(doi.length<2){const C=F.flatMap(f=>f.L).filter(g=>g.q.r>=Math.max(.35,ng)).map(g=>Math.log(g.co)).sort((a,b)=>a-b);if(C.length>4){let a=C[0],b=C.at(-1);for(let k=0;k<12;k++){m=(a+b)/2;const A=C.filter(x=>x<=m),B=C.filter(x=>x>m);if(!A.length||!B.length)break;a=giua(A);b=giua(B)}m=(a+b)/2;hai=b-a>.4&&Math.min(demCo(C,x=>x<=m),demCo(C,x=>x>m))>=C.length*.25}}
  for(const f of F){f.L.forEach(g=>g.to=!hai||Math.log(g.co)>m);if(hai){const C=f.L.filter(g=>!g.hong).map(g=>g.co),a=Math.min(...C),b=Math.max(...C);if(b/a>1.28)f.L.forEach(g=>g.to=g.co>Math.sqrt(a*b))}f.nhieu=f.L.some(g=>g.to)&&f.L.some(g=>!g.to);f.hai=hai}}
 const coNen=x=>/box|pill|glass|dark/.test(x.bg||''),cungDong2=(a,b)=>cungDong(a,b)&&Math.abs(a.co/b.co-1)<.45,mot=F.filter(f=>f.L.length>1&&f.L.filter(coNen).length===1&&f.L.some(g=>!coNen(g)&&cungDong2(g,f.L.find(coNen)))),cn=F.flatMap(f=>f.L).filter(coNen),kbox=!F[0].hai&&mot.length>0&&cn.length>1&&cn.length<F.flatMap(f=>f.L).length*.6;
 const all=F.flatMap(f=>f.L),nhieu=!kbox&&F[0].hai,out={};
 const st={...DEF().st,fonts:{},colors:{}};let mau;const tt=tot(all),vienDen=giua(tt.map(g=>g.m.vienDen)),xaDen=giua(tt.map(g=>g.m.xaDen)),vien=vienDen>.6&&vienDen-xaDen>.3;
 // nền sau chữ: lấy theo số đông của AI, màu thì đo
 const nenG=F.flatMap(f=>f.L.map(g=>({f,g}))).filter(({g})=>/box|pill|glass|dark/.test(g.bg||''));
 const inHoa=L=>L.length>0&&demCo(L,g=>g.text===g.text.toLocaleUpperCase('vi'))>L.length/2;
 if(!nhieu){// một cỡ chữ: họ mẫu Basic
  const khac=[];
  const thuong=mauChung(tot(kbox?all.filter(g=>!coNen(g)):all).map(g=>g.m.c1));for(const f of F)for(const g of f.L)if(g.q.r>=ng&&xa(g.m.c1,thuong.c)>90&&f.L.some(x=>x!==g&&xa(x.m.c1,thuong.c)<60))khac.push({f,g});
  const noi=demCo(khac,({f,g})=>f.noi&&g.text.split(/\s+/).some(w=>KHOP.chuan(w)===KHOP.chuan(f.noi))),kmau=khac.length>=2&&khac.length>=F.length*.25;
  const hoa=inHoa(all);let t=kbox?'basic3':kmau?(noi/khac.length>.6?'basic4':hoa?'basic5':'basic2'):hoa?'basic5':vien?'basic1':'basic6';
  // các mẫu Basic khác nhau ở in hoa và viền, chọn cái gần nhất
  const U=TPL[t];if(!kbox&&!kmau&&hoa&&!vien)t='basic7';if(U&&kmau&&!vien&&!hoa&&t==='basic2')t='basic10';st.tpl=t;out.kieu=kbox?'tô nền từ đang nói':kmau?(t==='basic4'?'đổi màu từ đang nói':'đổi màu từ nhấn'):'một kiểu chữ đều';
  st.fonts.b=bau(tot(all))[0][0];st.colors.b=hex(thuong.c);if(kbox)st.colors.s=hex(mauChung(cn.map(g=>g.m.vien||(laMau(g.bgcolor)?rgb(g.bgcolor):[255,106,61]))).c);else if(kmau)st.colors.s=hex(mauChung(khac.map(x=>x.g.m.c1)).c);
  st.scale=giua(tt.map(g=>g.co/k/(u*.72)));if(kbox)out.nenRieng=1;mau=[{tpl:t,n:1}]}
 else{// nhiều cỡ: tìm mẫu có cách xếp gần nhất
  const to=all.filter(g=>g.to),nho=all.filter(g=>!g.to),loai=g=>FONTS[g.q.f][1]==='s'||g.font==='script',toS=to.filter(loai),toB=to.filter(g=>!loai(g)),nhoS=nho.filter(loai),nhoN=nho.filter(g=>!loai(g)),can0=L=>L.reduce((t,g)=>t+(g.q.r>=ng?g.q.r:.01),0),viet=can0(toS)>can0(toB);
  const ch=(L,k)=>{const o=bau(L.filter(g=>g.q.r>=ng)).filter(([f])=>k==='s'?FONTS[f][1]==='s':FONTS[f][1]!=='s');return o[0]?.[0]};
  if(toB.length&&!viet)st.fonts.b=ch(toB,'b');if(nhoN.length)st.fonts.n=ch(nhoN,'n');/* hai phông ngang ngửa nhau thì dùng chung một phông cho đỡ lẫn */if(st.fonts.n&&st.fonts.b&&st.fonts.n!==st.fonts.b){const o=new Map(bau(nhoN.filter(g=>g.q.r>=ng)));if((o.get(st.fonts.b)||0)>o.get(st.fonts.n)*.8)st.fonts.n=st.fonts.b}const S1=[...toS,...nhoS];if(S1.length>=2||viet)st.fonts.s=ch(S1,'s');for(const q in st.fonts)if(!st.fonts[q])delete st.fonts[q];
  const M=(r,L)=>{L=L.filter(g=>g.q.r>=ng);if(!L.length)return;/* chữ trên nền vẽ phẳng, sáng hay được đổi sang màu tối riêng: có chữ trên cảnh quay thì chỉ lấy chữ đó. Chữ đang mờ dần thì tối hơn thật, nên ưu tiên cụm sáng và rõ */const X=L.filter(g=>!(g.m.xa&&sang(g.m.xa)>170&&g.m.xaLech<30));if(X.length)L=X;const Q=L.map(g=>g.q.r*(sang(g.m.c1)/255)**3),a=mauChung(L.map(g=>g.m.c1),Q),b=mauChung(L.map(g=>g.m.c2),Q);st.colors[r]=hex(sang(a.c)>sang(b.c)?a.c:b.c);return xa(a.c,b.c)};if(!viet)M('b',toB);M('n',nhoN);M('s',S1);
  const hop=to.filter(coNen),khoi=hop.length>to.length*.4&&nhieuNen(F,tot),hoaB=inHoa(toB),hoaN=inHoa(nhoN);
  // xếp trái hay xếp giữa: so mép trái và tim của các dòng trong cùng một khung
  let lt=0,lg=0;const can=F.filter(f=>f.nhieu).map(f=>{const L=f.L.filter(g=>g.q.r>=.2),A=L.find(g=>g.to)||f.L.find(g=>g.to),w=f.hop[2]-f.hop[0];for(const g of L)if(g!==A&&!cungDong(g,A)){lt+=Math.min(.3,Math.abs(g.px[0]-A.px[0])/w);lg+=Math.min(.3,Math.abs((g.px[0]+g.px[2])-(A.px[0]+A.px[2]))/2/w)}return{ngang:L.some(g=>g!==A&&cungDong(g,A))}}),nT=lg,nG=lt,nN=demCo(can,c=>c.ngang);
  const lay=khoi?'khoi':viet?(nN>can.length*.4?'dan':'viet'):nN>can.length*.4?'side':nT>=nG?'trai':'giua';
  const sc=T=>(T.lay===lay?4:0)+(!!T.up===hoaB?1.5:0)+(!!T.upn===hoaN?1.2:0)+(T.skew?-1.5:0)+(T.b===st.fonts.b?.8:0)+(T.s===st.fonts.s?.4:0)+(T.n===st.fonts.n?.4:0);
  const X=Object.values(TPL).filter(T=>T.lay!=='plain').sort((a,b)=>sc(b)-sc(a));st.tpl=X[0].id;if(khoi){/* mẫu khối tự vẽ nền cho chữ to theo bảng màu, chọn bảng gần màu nhất */const tb=T=>{const[u,v]=PAL[T.p].a.map(rgb);return u.map((x,i)=>(x+v[i])/2)},HM=hop.map(g=>g.m.vien||g.m.xa||[128,128,128]),c=mauChung(HM,HM.map(v=>Math.max(...v)-Math.min(...v))).c;{const d=v=>Math.max(...v)-Math.min(...v),V=HM.map(d).sort((a,b)=>b-a)[HM.length>>2],N=HM.filter(v=>d(v)>=V);st.colors.a=hex([0,1,2].map(j=>giua(N.map(v=>v[j]))))}const Y=X.filter(T=>T.lay==='khoi').sort((a,b)=>xa(tb(a),c)-xa(tb(b),c)+(!!b.up===hoaB?1:0)*60-(!!a.up===hoaB?1:0)*60);if(Y[0])st.tpl=Y[0].id;delete st.colors.b}
  /* chữ viết tay làm chính: hàng cuối dùng phông của hàng nhỏ, màu của chữ viết tay */if(viet){if(st.fonts.n)st.fonts.b=st.fonts.n;if(st.colors.s)st.colors.b=st.colors.s}
  st.up=viet?inHoa(F.flatMap(f=>{const A=f.L.find(g=>g.to&&loai(g));return A?f.L.filter(g=>g!==A&&g.px[1]>A.px[1]+(A.px[3]-A.px[1])*.4):[]})):hoaB;if(nho.length)st.upn=hoaN;
  // không thấy chữ viết tay thì phần sau từ nhấn cũng dùng phông chữ to
  if(!st.fonts.s&&st.fonts.b){st.fonts.s=st.fonts.b;const c=st.colors.b;if(c)st.colors.s=c}
  if(['giua','trai','viet','khoi'].includes(lay)){const T=F.filter(f=>f.nhieu).map(f=>{const a=f.L.filter(g=>g.to&&g.q.r>=.2).map(g=>g.co),b=f.L.filter(g=>!g.to&&g.q.r>=.2).map(g=>g.co);return a.length&&b.length?giua(b)/giua(a):0}).filter(Boolean);if(T.length)st.nho=+Math.max(.6,Math.min(2,giua(T)/(lay==='viet'?.6/1.75:lay==='khoi'?.6/1.05:.6/1.22))).toFixed(2)}
  out.kieu=LAY[lay].toLowerCase();mau=[{tpl:st.tpl,n:1}];
  const A=demCo(to,g=>xa(g.m.c1,g.m.c2)>45)/to.length;out.chuyen=A>.5;st.grad=false}
 // nền chung cho cả câu
 if(!out.nenRieng&&nenG.length>all.length*.5&&demCo(F,f=>f.L.every(coNen))>F.length*.45){const loai=giua(nenG.map(x=>x.g.bg)),c=mauChung(nenG.filter(({g})=>g.m.xa).map(({g})=>g.m.xa));const s=sang(c.c),lt=demCo(nenG,({g})=>g.bg===loai);const lechN=giua(nenG.map(({g})=>g.m.xaLech));if(/box|pill/.test(loai)&&c.ti>.55&&lechN<30){st.nen=s>225?'giay':'dac';st.nenColor=hex(c.c)}else if(s<110)st.nen='toi';else st.nen='kinhtrang'}
 // AI hay bỏ sót tấm nền phẳng: đo thẳng, nhiều cụm có cùng một màu phẳng bao quanh thì là nền
 if(!out.nenRieng&&st.nen==='khong'){const P=all.filter(g=>g.q.r>=ng&&g.m.xa&&g.m.xaLech<16),co=F.filter(f=>f.L.some(g=>P.includes(g))).length;if(P.length>3){const c=mauChung(P.map(g=>g.m.xa));if(c.ti>.7&&co>=F.length*.4){st.nen=sang(c.c)>225?'giay':'dac';st.nenColor=hex(c.c)}}}
 // gần trắng thì là trắng: chữ đang mờ dần hoặc nén video làm lệch chút xíu
 for(const q of['n','b','s'])if(st.colors[q]){const v=rgb(st.colors[q]);if(Math.min(...v)>212&&Math.max(...v)-Math.min(...v)<26)st.colors[q]='#ffffff'}
 st.shadow=!vien;st.glow=demCo(all,g=>g.glow===true)>all.length*.6;
 // vị trí
 st.x=giua(F.map(f=>(f.hop[0]+f.hop[2])/2/f.cv.width));st.y=giua(F.map(f=>(f.hop[1]+f.hop[3])/2/f.cv.height));if(Math.abs(st.x-.5)<.06)st.x=.5;
 const maxw=Math.max(2,Math.min(10,giua(F.map(f=>f.tu),.8)));
 // cỡ: dàn thử đúng những chữ đó rồi so với hình
 const ctx=new OffscreenCanvas(8,8).getContext('2d'),tyle=[];if(nhieu){for(const f of F){const ws=f.L.slice().sort((a,b)=>a.px[1]-b.px[1]||a.px[0]-b.px[0]).flatMap(g=>g.text.split(/\s+/).map(t=>({t,s:0,e:1,em:g.to?1:0}))),A=layout(ctx,ws,{...st,scale:.6},f.cv.width,f.cv.height),p=A.pcs.filter(p=>p.role===(st.tpl&&TPL[st.tpl].lay==='viet'||TPL[st.tpl].lay==='dan'?'s':'b')).map(p=>p.size*A.k/FONTS[p.font][2]),t=f.L.filter(g=>g.to).map(g=>g.co);if(p.length&&t.length)tyle.push(.6*Math.max(...t)/Math.max(...p))}st.scale=giua(tyle)||1}
 st.scale=+Math.max(.4,Math.min(2,st.scale)).toFixed(2);st.x=+st.x.toFixed(3);st.y=+Math.max(.05,Math.min(.95,st.y)).toFixed(3);
 return{st,mau,maxw,khop:giua(F.map(f=>f.khop)),F,bo:F0.length-F.length,...out}}
const nhieuNen=(F,tot)=>{const P=F.filter(f=>f.nhieu).map(f=>[tot(f.L).find(g=>g.to),tot(f.L).find(g=>!g.to)]).filter(([a,b])=>a?.m.vien&&b?.m.vien);return P.length>0&&demCo(P,([a,b])=>xa(a.m.vien,b.m.vien)>85&&a.m.vienLech<34)>P.length*.5};
/* nhịp cắt: video đã cắt lặng thì gần như không còn chỗ im dài */
function nhip(m){if(!m.env||m.dur<8)return null;const E=Uint8Array.from(atob(m.env),c=>c.charCodeAt(0)),so=[...E].sort((a,b)=>a-b),lo=so[so.length*.05|0],hi=so[so.length*.92|0],th=lo+(hi-lo)*.35;let n=0,c=0,nghi=[];for(let i=0;i<E.length;i++){if(E[i]<th)c++;else{if(c>=12)nghi.push(c/100);if(c>=45)n++;c=0}}return{cat:n/(m.dur/60)<2.5,nghi:giua(nghi,.8)}}
return{luc,loc,phan,gop,nhip,giua}})();

/* ---------- chạy và giao diện ---------- */
let kqHoc=null;
const anhJpg=async c=>{const k=Math.min(1,640/Math.max(c.width,c.height*.56)),o=new OffscreenCanvas(Math.round(c.width*k),Math.round(c.height*k));o.getContext('2d').drawImage(c,0,0,o.width,o.height);return'data:image/jpeg;base64,'+await b64File(await o.convertToBlob({type:'image/jpeg',quality:.8}))};
async function hoiXem(anh,loi){let err;for(const may of['gemma','qwen']){if(ngung)throw dung();let r;try{r=await fetch('/api/xem',{method:'POST',headers:{'content-type':'application/json','x-ma':MA()},signal:AbortSignal.timeout(70000),body:JSON.stringify({anh,loi,may})})}catch{err=Error('AI xem hình không trả lời, kiểm tra mạng');continue}const j=await r.json().catch(()=>({}));if(r.ok)return j.khung;err=Object.assign(Error(j.error||'AI xem hình báo lỗi '+r.status),{ma:r.status===401});if(r.status===401||j.het)break}throw err}
async function hocStyle(fs){fs=[...fs].slice(0,3);if(!fs.length)return;if(busy||xj)return toast('Chờ việc đang chạy xong đã');if(!canMa())return;if(playing)play(false);ngung=false;const pr=(t,p)=>{if(ngung)throw dung();setBusy(t,p,1)};
 try{const K=[],N=[];let W,H,loiX;const moi=Math.max(5,Math.round(18/fs.length));for(const[vi,f]of fs.entries()){const lb=fs.length>1?`(${vi+1}/${fs.length}) `:'';pr(lb+'Đang mở video mẫu',2);const m=await MAY.docMau(f,{lang:S.set.lang,kw:S.set.kw,ma:MA()},(t,p)=>pr(lb+t,p));if(!W){W=m.w;H=m.h}N.push(HOC.nhip(m));
   pr(lb+'Đang chụp các khung hình có chữ',42);const T=HOC.luc(m,moi),C=await MAY.khung(f,T),X=T.map((t,i)=>({t,cv:C[i]})).filter(x=>x.cv),lo=[];for(let i=0;i<X.length;i+=3)lo.push(X.slice(i,i+3));let i=0,xong=0;
   await Promise.all([0,1,2,3,4].map(async()=>{while(i<lo.length){const L=lo[i++],loi=L.map(x=>m.words.filter(w=>w.e>x.t-2.6&&w.s<x.t+.5).map(w=>w.t).join(' '));try{const R=await hoiXem(await Promise.all(L.map(x=>anhJpg(x.cv))),loi);R.forEach((r,j)=>{const x=L[(r.i||j+1)-1];if(x&&r.groups.length)K.push({...x,g:r.groups,loi:loi[(r.i||j+1)-1]||'',noi:[...m.words].reverse().find(w=>w.s<=x.t)?.t})})}catch(e){if(e.ngung||e.ma)throw e;loiX=e}pr(lb+'AI đang xem kiểu chữ',45+35*++xong/lo.length)}}))}
  if(!K.length)throw loiX||Error('Không thấy chữ nào trong video mẫu. Video cần có chữ chạy theo lời nói.');const F=[],KL=HOC.loc(K);for(const[i,x]of KL.entries()){pr('Đang đo phông, màu và cỡ chữ',80+18*i/KL.length);await sleep(0);const p=HOC.phan(x.cv,x.g,x.loi,x.noi);if(p)F.push(p)}if(F.length<2)throw Error('Chỉ đọc được quá ít chữ trong video mẫu, chưa đủ để học style. Thử một video có chữ to và rõ hơn.');
  const r=HOC.gop(F,W,H),nh=N.find(Boolean),d=DEF().set,s=locStyle({loai:'tu-edit-style',name:fs[0].name.replace(/\.\w+$/,''),at:Date.now(),st:r.st,set:{...d,maxw:r.maxw,den:'em',...(nh?.cat?{min:.35,pad:Math.max(.05,Math.min(.2,nh.nghi/2||.1))}:{})},ratio:'goc',mau:r.mau,coSfx:true,tiSfx:.5,coCat:!!nh?.cat});
  setBusy(null);kqHoc={s,r,W,H,n:F.length};tab='style';hien('l');pane();$('#pane').scrollTop=0;moHoc()}catch(e){setBusy(null);if(e.ngung)toast('Đã dừng');else{loiMa(e);console.warn(e);toast(e.message,1)}pane()}}
const chonMau=()=>{const i=h('input',{type:'file',accept:'video/*,.mov,.mkv',multiple:true,onchange:()=>hocStyle(i.files)});i.click()};
/* so sánh: bên trái là video mẫu, bên phải là chữ của tool dựng theo style vừa học */
function veSo(f,st,Wd){const cv=f.cv,k=Wd/cv.width,b=f.hop,cao=Math.min(cv.height,Math.max((b[3]-b[1])*2.6,cv.width*.5)),y=Math.max(0,Math.min(cv.height-cao,(b[1]+b[3])/2-cao/2)),mk=()=>{const c=h('canvas',{width:Wd,height:Math.round(cao*k)});return[c,c.getContext('2d')]},[a,g]=mk(),[c,q]=mk();g.drawImage(cv,0,y,cv.width,cao,0,0,Wd,cao*k);
 q.drawImage(cv,0,y,cv.width,cao,0,0,Wd,cao*k);q.save();q.filter='blur(14px)';q.drawImage(cv,0,y,cv.width,cao,-10,-10,Wd+20,cao*k+20);q.restore();const ws=f.L.slice().sort((a,b)=>Math.abs(a.px[1]-b.px[1])<(a.px[3]-a.px[1])*.5?a.px[0]-b.px[0]:a.px[1]-b.px[1]).flatMap(g=>g.text.split(/\s+/).map(t=>({t,s:0,e:1,em:g.nhan||g.to&&f.nhieu?1:0})));if(!ws.some(w=>w.em))ws.at(-1).em=1;q.setTransform(k,0,0,k,0,-y*k);const L=layout(q,ws,st,cv.width,cv.height);const kar=TPL[st.tpl].kara,n=ws.length-1;drawLine(q,L,{...st,anim:'khong'},5,w=>kar?(ws.indexOf(w)<n?[0,1]:[4,9]):[0,1],99);return[a,c]}
function moHoc(){const d=$('#dlg'),{s,r}=kqHoc,F=[...r.F].sort((a,b)=>b.tu-a.tu||b.khop-a.khop).slice(0,3),ten=h('input',{type:'text',value:s.name,maxLength:60,'aria-label':'Tên style'});
 const luu=viec(async()=>{const t=ten.value.trim();if(!t)return ten.focus();s.name=t.slice(0,60);await ghiStyle(s);STY=[s,...STY.filter(x=>x.id!==s.id)];chonAI(s);if(!styMD())localStorage.styleMD=s.id;chonS=s.id;d.close();pane();veChon();toast(`Đã lưu style "${s.name}". Giờ đưa video mới vào là AI edit theo kiểu này.`)});
 const o=c=>h('span',{className:'oma',style:'background:'+c,title:c}),P=TPL[s.st.tpl],ph=[...new Set(Object.values(s.st.fonts))].map(f=>FONTS[f][0]).join(', ');
 d.onclose=()=>d.replaceChildren();d.replaceChildren(h('div',{className:'row'},h('b',{id:'dlgt',style:'flex:1'},'Style học được từ video mẫu'),h('button',{onclick:()=>d.close()},'Đóng')),
  h('div',{className:'dl'},h('div',{className:'so2'},h('b',{},'Video mẫu'),h('b',{},'Tool dựng lại'),F.flatMap(f=>veSo(f,s.st,280))),h('div',{className:'mu',style:'padding:4px 8px'},`Kiểu: ${r.kieu}. Phông gần nhất: ${ph||FONTS[P.b][0]}. Tối đa ${s.set.maxw} từ mỗi câu. ${s.coCat?'Có cắt lặng.':'Không cắt lặng.'} Màu: `,...Object.values(s.st.colors).map(o))),
  h('div',{className:'ft'},h('span',{className:'mu'},'Đây là bản gần giống, dùng phông và hiệu ứng có sẵn của tool. Tiếng động chưa học được từ video, tool dùng bộ mặc định. Lưu xong bạn vẫn chỉnh được: áp style vào một dự án, sửa ở khung bên phải, rồi bấm Cập nhật.'),h('div',{className:'row link'},ten,h('button',{className:'pri',id:'luuhoc',onclick:luu},'Lưu style'))));if(!d.open)d.showModal()}
