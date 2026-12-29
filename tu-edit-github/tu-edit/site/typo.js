'use strict';
/* Bộ máy chữ: dàn trang + vẽ. Bản xem trước và bản xuất dùng chung đúng một hàm vẽ. */
const FONTS={ // tên file: [tên hiện, loại, hệ số cỡ]
Anton:['Anton','b',1],Oswald:['Oswald','b',.98],Montserrat:['Montserrat đậm','b',.84],BeVietnamPro:['Be Vietnam Pro','b',.86],SairaCondensed:['Saira Condensed','b',1.08],Phudu:['Phudu','b',.92],LeagueGothic:['League Gothic','b',1.2],DelaGothicOne:['Dela Gothic','b',.76],Unbounded:['Unbounded','b',.7],Bungee:['Bungee','b',.74],BarlowCondensed:['Barlow Condensed','b',1.08],PlayfairDisplay:['Playfair Display','b',.94],CormorantGaramond:['Cormorant Garamond','b',1.1],YesevaOne:['Yeseva One','b',.9],Prata:['Prata','b',.86],MontserratMedium:['Montserrat vừa','n',.86],BeVietnamProRegular:['Be Vietnam thường','n',.88],
DancingScript:['Dancing Script','s',1.1],Pacifico:['Pacifico','s',.86],Lobster:['Lobster','s',1.02],Charm:['Charm','s',1],Charmonman:['Charmonman','s',.92],GreatVibes:['Great Vibes','s',1.2],Ephesis:['Ephesis','s',1.18],WindSong:['WindSong','s',.94],ImperialScript:['Imperial Script','s',1.4],Playball:['Playball','s',1.02],MeaCulpa:['Mea Culpa','s',1.36],Corinthia:['Corinthia','s',1.5],Birthstone:['Birthstone','s',1.32],Allison:['Allison','s',1.5]};
const PAL={ // n: chữ thường, b: chữ to, s: viết tay, a: màu nhấn / nền nhãn
trang:{n:['#ffffff'],b:['#ffffff','#d9dde3'],s:['#ffffff'],a:['#ffffff','#e6e6e6']},
vang:{n:['#fff6e2'],b:['#ffe9b0','#c8892f'],s:['#ffd98a','#e0a040'],a:['#f0c36a','#b87a26']},
hong:{n:['#fff0f3'],b:['#ffd5de','#e98aa2'],s:['#ffb3c4','#f2708f'],a:['#f7a1b5','#d9607e']},
dao:{n:['#fff4ee'],b:['#ffd9c4','#f0926a'],s:['#ffc3a5','#ef7f55'],a:['#ffab85','#e2683c']},
ngoc:{n:['#effffb'],b:['#c9fff0','#3dbfa3'],s:['#8ff0d8','#35b39a'],a:['#55d6ba','#1d8f7a']},
xanh:{n:['#eef6ff'],b:['#cfe6ff','#3f8ef0'],s:['#7cc0ff','#2f7bf0'],a:['#4aa0ff','#1b5fd0']},
tim:{n:['#f7f1ff'],b:['#e6d4ff','#9a6cf0'],s:['#cfaeff','#8a55ee'],a:['#a97bff','#6a3bd0']},
bac:{n:['#e8ebef'],b:['#ffffff','#8d97a5'],s:['#dfe6ee','#a5b0be'],a:['#c4ccd6','#7e8997']},
lua:{n:['#fff5e8'],b:['#ffd25a','#f2561d'],s:['#ffb43c','#f0601e'],a:['#ff8a2b','#dd3f12']},
do:{n:['#fff2ef'],b:['#ffffff','#ffc9c2'],s:['#ff7a6e','#e0302c'],a:['#ef4038','#b3161a']},
la:{n:['#f7ffe9'],b:['#efffc4','#8fc63a'],s:['#cdf07a','#7fb82e'],a:['#a5d64a','#5b8f1e']},
kem:{n:['#fbf3e4'],b:['#fffaf0','#dcc6a0'],s:['#f1d9ae','#cfa869'],a:['#e6cfa6','#b8925a']},
dong:{n:['#fbeee4'],b:['#ffe0c7','#b8734a'],s:['#f3b58c','#b86a3e'],a:['#d99268','#8e4c2a']},
neon:{n:['#f2ffff'],b:['#d5ff3f','#7dff6a'],s:['#46f0ff','#29b7ff'],a:['#d5ff3f','#8ef05a']}};
const SAMPLES={
lamdep:'Bí quyết|làn da|căng bóng;Ba bước|dưỡng ẩm|mỗi tối;Trẻ hơn|mười tuổi|thật không;Đừng để|nám sạm|quay lại;Chăm da|đúng cách|từ hôm nay;Vẻ đẹp|tự nhiên|của bạn;Son môi|mềm mượt|cả ngày;Liệu trình|phục hồi|chuyên sâu;Ưu đãi|giảm nửa giá|tuần này;Da dầu|mụn ẩn|phải làm sao;Bật tông|rạng rỡ|sau một đêm;Thư giãn|toàn thân|chiều nay;Tinh chất|vitamin C|mỗi sáng;Mái tóc|suôn mượt|bồng bềnh;Nàng thơ|dịu dàng|trong gương;Chống nắng|đủ lượng|mới hiệu quả;Tự tin|mặt mộc|ra phố;Giữ dáng|không cần|nhịn ăn;Chân mày|sắc nét|tự nhiên;Tái tạo|làn da|tươi mới;Móng xinh|đi tiệc|cuối tuần;Khách hàng|yêu thích|nhất;Hương thơm|dịu nhẹ|lưu lâu;Lắng nghe|làn da|của mình;Soi da|miễn phí|tại quán;Mắt cười|long lanh|hơn;Quên đi|quầng thâm|mệt mỏi;Chuyện|con gái|thì thầm;Trước và|sau|khác hẳn;Đẹp theo|cách riêng|của em',
fashion:'Mặc đẹp|mỗi ngày|thật dễ;Bộ vest|vừa vặn|cho anh;Phối đồ|đơn giản|mà sang;Áo trắng|chưa bao giờ|lỗi mốt;Bảng màu|mùa thu|năm nay;Chất vải|quyết định|tất cả;Đi làm|thanh lịch|như thế nào;Dạo phố|cuối tuần|cùng nhau;Một chiếc|váy đen|là đủ;Phong cách|tối giản|lên ngôi;Đường may|tinh tế|từng chi tiết;Chọn size|đúng chuẩn|vóc dáng;Hàng mới|vừa về|sáng nay;Quần jean|ống rộng|hack dáng;Khí chất|quý cô|hiện đại;Bộ sưu tập|giới hạn|xuân hè;Phụ kiện|nhỏ xinh|tạo điểm nhấn;Người mẫu|chính là|bạn;Từ bản vẽ|đến sàn diễn|một mùa;Giày da|thủ công|bền đẹp;Đừng mặc|theo số đông|nữa;Tự do|chuyển động|cả ngày;Tủ đồ|mười món|ba mươi bộ;Lụa mềm|bay nhẹ|trong gió;Nét cũ|phố xưa|trở lại;Cá tính|không cần|giải thích;Mua một|tặng một|hôm nay;Đi biển|mặc gì|cho xinh;Gu của|anh ấy|rất lạ;Thời trang|bền vững|bắt đầu từ đây',
food:'Món ngon|mỗi ngày|tại nhà;Phở bò|nóng hổi|sáng sớm;Nước dùng|ninh mười tiếng|đậm đà;Quán nhỏ|cuối hẻm|đông nghẹt;Cà phê|sữa đá|Sài Gòn;Bánh mì|giòn rụm|vừa ra lò;Ăn là|ghiền|luôn đó;Combo|trưa no nê|giá mềm;Lẩu cay|xé lưỡi|ngày mưa;Hải sản|tươi sống|trong ngày;Vị ngọt|tuổi thơ|quay về;Công thức|bí truyền|của ngoại;Nướng than|thơm lừng|cả xóm;Khai trương|giảm sâu|ba ngày;Bếp nhà|đỏ lửa|mỗi chiều;Trà trái cây|mát lạnh|giải nhiệt;Topping|đầy ụ|không tiếc tay;Cơm tấm|sườn bì chả|đúng điệu;Bún chả|Hà Nội|chuẩn vị;Đầu bếp|chia sẻ|mẹo nhỏ;Bánh kem|dâu tươi|mềm mịn;Ăn khuya|cùng hội|bạn thân;Đặt bàn|sớm|kẻo hết;Một miếng|nhớ mãi|không quên;Rau sạch|từ vườn|đến bàn;Chấm mắm|me chua|cay nhẹ;Tiệc nướng|sân thượng|tối nay;Kem tươi|tan chảy|trong miệng;Mâm cơm|ngày Tết|sum vầy;Nhâm nhi|chút rượu|ngày gió',
cuoi:'Ngày ta|chung đôi|về một nhà;Em đồng ý|nhé anh|mãi mãi;Trọn đời|bên nhau|dù nắng mưa;Khoảnh khắc|trao nhẫn|thiêng liêng;Cô dâu|xinh nhất|hôm nay;Từ bạn|thành vợ|thành chồng;Chuyện tình|mười năm|đẹp như mơ;Nắm tay|thật chặt|em ơi;Lời hứa|dưới mưa|năm ấy;Ngày lành|tháng tốt|rước dâu;Ba mẹ|tiễn con|về nhà chồng;Mùa cưới|đã về|trên phố;Hoa cưới|trắng tinh|trong tay em;Thương nhau|từ thuở|học trò;Cảm ơn|vì đã đến|bên đời;Điệu nhảy|đầu tiên|của chúng mình;Hẹn ước|trăm năm|không phai;Gửi em|người thương|của anh;Thiệp hồng|trao tay|bạn bè;Lễ gia tiên|ấm áp|sum họp;Bình minh|bên biển|hai ta;Váy cưới|lấp lánh|dưới đèn;Giây phút|vỡ oà|hạnh phúc;Mình cưới|nhau đi|em nhé;Tình yêu|giản dị|mà sâu;Album|ngày cưới|của tụi mình;Từ hôm nay|có nhau|mọi lúc;Yêu là|cùng nhìn|một hướng;Nụ hôn|đầu tiên|ngày cưới;Hạnh phúc|bắt đầu|từ đây',
xe:'Sức mạnh|vượt trội|trên mọi cung đường;Cầm lái|là mê|ngay lập tức;Nội thất|sang trọng|từng đường chỉ;Êm ái|tuyệt đối|trên cao tốc;Động cơ|bền bỉ|theo năm tháng;Thiết kế|dẫn đầu|xu hướng;Lái thử|miễn phí|cuối tuần;Trả góp|nhẹ nhàng|mỗi tháng;An toàn|năm sao|cho cả nhà;Tăng tốc|sáu giây|bứt phá;Đêm phố|một mình|một xe;Đổi xe|lên đời|dễ dàng;Chinh phục|mọi địa hình|cùng bạn;Khoang lái|yên tĩnh|lạ thường;Xe điện|tương lai|đã đến;Màu mới|cực chất|năm nay;Bảo dưỡng|đúng hạn|xe bền;Giao xe|tận nhà|trong ngày;Đánh thức|đam mê|sau tay lái;Đẳng cấp|người đi trước|thời đại'};
const CATS={lamdep:['Làm đẹp',30],fashion:['Fashion',30],food:['Food',30],cuoi:['Cưới',30],xe:['Xe',20],basic:['Basic',12]};
/* gu riêng của từng ngành: kiểu dàn, phông to, phông thường, phông viết tay, màu */
const GU={
lamdep:{lay:'trai giua viet dan side nhan hoa bac vien',b:'Montserrat PlayfairDisplay YesevaOne Phudu Oswald Prata',n:'MontserratMedium BeVietnamProRegular CormorantGaramond',s:'DancingScript GreatVibes Ephesis Charm Playball',p:'hong trang ngoc dao kem tim xanh'},
fashion:{lay:'giua trai dan viet hoa side vien bac dau',b:'PlayfairDisplay Oswald CormorantGaramond Prata LeagueGothic BarlowCondensed Unbounded',n:'CormorantGaramond MontserratMedium BarlowCondensed',s:'ImperialScript WindSong MeaCulpa Allison GreatVibes',p:'trang kem bac dong vang trang ngoc'},
food:{lay:'khoi trai nhan viet bac giua side dan dau',b:'Phudu Anton DelaGothicOne Bungee Montserrat LeagueGothic YesevaOne',n:'BeVietnamPro BarlowCondensed MontserratMedium',s:'Pacifico Lobster Playball DancingScript Charm',p:'lua vang do la kem dao trang'},
cuoi:{lay:'hoa viet giua dan trai vien side dau',b:'CormorantGaramond PlayfairDisplay Prata YesevaOne',n:'CormorantGaramond MontserratMedium Prata',s:'GreatVibes MeaCulpa Corinthia Birthstone ImperialScript Charmonman Allison',p:'kem hong trang vang dong bac'},
xe:{lay:'bac nhan trai khoi side dan giua dau',b:'SairaCondensed Unbounded Oswald Anton BarlowCondensed',n:'BarlowCondensed MontserratMedium SairaCondensed',s:'Playball Allison WindSong DancingScript',p:'bac xanh vang dong lua neon do'}};
const LAY={trai:'Xếp trái',giua:'Xếp giữa',viet:'Viết tay lớn',dan:'Đan viết tay',side:'Hai cột',nhan:'Nhãn màu',hoa:'Hoạ tiết',bac:'Bậc thang',vien:'Khung góc',khoi:'Khối màu',dau:'Chữ đầu lớn'};
const TPL={};
for(const c in GU){const g=GU[c],L=k=>g[k].split(' '),lay=L('lay'),b=L('b'),n=L('n'),s=L('s'),p=L('p');
 SAMPLES[c].split(';').forEach((x,i)=>{const id=c+(i+1),r=Math.floor(i/lay.length);
  TPL[id]={id,cat:c,lay:lay[i%lay.length],b:b[(i+r)%b.length],n:n[(i+2*r)%n.length],s:s[(i*2+r)%s.length],p:p[(i*3+r*2)%p.length],up:(i+r)%3!==1,upn:i%4===0,skew:c==='xe'&&i%2===0?.16:0,sample:x.split('|')}})}
[['Trắng viền đen',{b:'BeVietnamPro',p:'trang',stroke:1}],['Từ nhấn vàng',{b:'BeVietnamPro',p:'trang',em:'#ffd23c',stroke:1}],['Tô từ đang nói',{b:'Montserrat',p:'trang',kara:'box',em:'#ff6a3d'}],['Sáng từ đang nói',{b:'Montserrat',p:'trang',kara:'color',em:'#ffd23c',stroke:1}],['In hoa đậm',{b:'Anton',p:'trang',em:'#ff5a4a',up:1,stroke:1}],['Mảnh sạch',{b:'BeVietnamProRegular',p:'trang'}],['Gọn hẹp',{b:'BarlowCondensed',p:'trang',em:'#5ad1ff',up:1}],['Xanh lá nổi',{b:'Montserrat',p:'trang',em:'#7dff6a',up:1,stroke:1}],['Báo chí',{b:'PlayfairDisplay',p:'kem',em:'#ffcf87'}],['Viết tay',{b:'DancingScript',p:'trang',em:'#ffc3d0'}],['Tròn đậm',{b:'DelaGothicOne',p:'trang',em:'#ffd23c',stroke:1}],['Rộng hiện đại',{b:'Unbounded',p:'trang',em:'#d5ff3f'}]].forEach(([t,o],i)=>TPL['basic'+(i+1)]={id:'basic'+(i+1),cat:'basic',lay:'plain',n:o.b,s:o.b,title:t,sample:['Chữ thường','dễ đọc','cả video'],...o});
const NEN={khong:'Không nền',kinhmau:'Kính màu',kinhtrang:'Kính trắng',bong3d:'Nút bóng 3D',the3d:'Thẻ bóng 3D',nutneon:'Nút neon',khunggoc:'Khung góc',khungneon:'Khung neon',chat:'Bong bóng chat',dac:'Khối đặc',toi:'Kính tối',chuyen:'Chuyển sắc',giay:'Giấy trắng',mo:'Mờ tối dần'};
const ANIM={mau:'Theo mẫu',truot:'Trượt lên',mo:'Mờ dần',bat:'Bật nảy',khong:'Hiện luôn'};

let FREADY=null;
function loadFonts(){return FREADY||(FREADY=Promise.all(Object.keys(FONTS).map(async k=>{const f=new FontFace('TE_'+k,`url(fonts/${k}.ttf)`);await f.load();document.fonts.add(f)})))}
const cssF=(k,px)=>`${px}px "TE_${k}"`;
const _mc=new Map();
function meas(ctx,font,text){const k=font+'|'+text;let m=_mc.get(k);if(!m){ctx.font=cssF(font,200);const q=ctx.measureText(text);m={w:q.width/200,a:q.actualBoundingBoxAscent/200,d:q.actualBoundingBoxDescent/200,l:q.actualBoundingBoxLeft/200,r:q.actualBoundingBoxRight/200};if(_mc.size>9000)_mc.clear();_mc.set(k,m)}return m}

/* cả câu -> trước | nhấn | sau */
function spans(ws){let a=ws.findIndex(w=>w.em);if(a<0)a=ws.length-1;let b=a;while(b+1<ws.length&&ws[b+1].em&&b-a<3)b++;return[ws.slice(0,a),ws.slice(a,b+1),ws.slice(b+1)]}
const STOP=new Set('là và thì mà của có cho với các những một này đó kia được bị ở trong ra vào lên xuống đến từ rồi nha nhé ạ à ừ ờ cái con để khi nếu nhưng hay hoặc cũng đã đang sẽ rất quá luôn như theo về tại vì do nên còn chỉ không mình bạn tôi anh em nó họ the a of to and is'.split(' '));
function autoEm(ws){if(!ws.length)return;ws.forEach(w=>delete w.em);let best=0,bs=-9;const sc=w=>{const t=w.t.replace(/[^\p{L}\p{N}]/gu,'');return(STOP.has(t.toLowerCase())?-3:0)+Math.min(6,t.length)*.5+(/\d/.test(t)?3:0)+(/^\p{Lu}/u.test(t)?.6:0)+Math.min(.6,w.e-w.s)*2};
 ws.forEach((w,i)=>{let s=sc(w)+(i?.4:0);const n=ws[i+1];if(n)s+=Math.max(-1,sc(n))*.5;if(s>bs){bs=s;best=i}});ws[best].em=1;if(ws[best+1]&&ws.length>2&&sc(ws[best+1])>0)ws[best+1].em=1}

/* st: {tpl, scale, x, y, fonts:{n,b,s}, colors:{n,b,s}, grad, shadow, glow, nen, nenColor, anim} */
function layout(ctx,words,st,W,H){
 const T=TPL[st.tpl]||TPL.basic1,P=PAL[T.p]||PAL.trang,U=Math.min(W,H)*.092*(st.scale||1);
 const F={n:st.fonts?.n||T.n,b:st.fonts?.b||T.b,s:st.fonts?.s||T.s};
 const C=r=>{let c=st.colors?.[r]?[st.colors[r]]:P[r];return st.grad===false?[c[0]]:c};
 const SZ={n:.6,b:1.22,s:1.28},duoi=!!F.s&&FONTS[F.s][1]!=='s';/* up, upn, nho: chỉ style học từ video mới có */let deco=[];
 const mk=(ws,r,o={})=>{const font=F[r],up=r==='b'?st.up??T.up:r==='n'?st.upn??T.upn:r==='s'&&duoi?st.up??T.up:0,size=U*(o.k||SZ[r])*(r==='n'?st.nho||1:r==='s'&&duoi?.9:1)*FONTS[font][2],tr=(o.tr||0)*size,sp=size*(r==='s'?.2:.24);let x=0,a=0,d=0;
  const out=ws.map(w=>{const t=up?w.t.toLocaleUpperCase('vi'):w.t,m=meas(ctx,font,t),q={t,w:m.w*size+tr*Math.max(0,[...t].length-1),x,src:w,l:m.l*size,r:m.r*size};x+=q.w+sp;a=Math.max(a,m.a*size);d=Math.max(d,m.d*size);return q});
  return{role:r,font,size,tr,words:out,w:Math.max(0,x-sp),a,d,fill:o.fill||C(r),stroke:T.stroke?1:0,...o}};
 const maxW=W*.86;
 // ngắt một nhóm từ thành nhiều dòng nếu quá dài
 const wrap=(ws,r,o,lim)=>{const all=mk(ws,r,o);if(all.w<=lim||ws.length<2)return[all];let best=1,bd=1e9;for(let i=1;i<ws.length;i++){const q=Math.max(mk(ws.slice(0,i),r,o).w,mk(ws.slice(i),r,o).w);if(q<bd){bd=q;best=i}}return[...wrap(ws.slice(0,best),r,o,lim),...wrap(ws.slice(best),r,o,lim)]};
 let rows=[];// mỗi hàng: {items:[piece],al:-1|0|1,dx,gap}
 const add=(ws,r,al=0,o={},g=.16,dx=0)=>{if(ws.length)wrap(ws,r,o,maxW).forEach((p,i)=>rows.push({items:[p],al,dx:dx*U,g:(i?.1:g)*U}))};
 let [A,K,Z]=spans(words);
 if(T.lay==='plain'){wrap(words,'b',{k:.72},maxW).forEach(p=>{p.plain=1;p.words.forEach(q=>{if(q.src.em&&T.em&&!T.kara)q.fill=[st.colors?.s||T.em]});rows.push({items:[p],al:0,g:.2*U,dx:0})})}
 else switch(T.lay){
 case'trai':add(A,'n',-1);add(K,'b',-1);add(Z,'s',Z.length?1:-1,{},.02,.25);break;
 case'giua':add(A,'n',0,{tr:.03});add(K,'b',0);add(Z,'s',0,{k:1.05},.04);break;
 case'viet':add(A,'n',-1,{},.1,.3);add(K,'s',0,{k:1.75},0);add(Z,'b',1,{k:.72},.04);break;
 case'dan':{if(A.length&&K.length){const a=mk(A,'n',{k:.78}),k=mk(K,'s',{k:1.45});if(a.w+k.w<maxW)rows.push({items:[a,k],al:0,dx:0,g:0,sp:.2*U});else{add(A,'n',-1,{k:.78});add(K,'s',1,{k:1.45},0)}}else add(K,'s',0,{k:1.6});add(Z,'b',0,{k:.95},.08);break}
 case'side':{const k=mk(K,'b',{k:1.4});if(A.length){const c=A.length>1?wrap(A,'n',{k:.56},Math.max(U*1.3,mk(A,'n',{k:.56}).w*.62)):[mk(A,'n',{k:.7})],cw=Math.max(...c.map(p=>p.w));if(cw+k.w<maxW){rows.push({col:c,items:[k],al:0,dx:0,g:0,sp:.2*U})}else{add(A,'n',-1);add(K,'b',-1)}}else add(K,'b',0,{k:1.4});add(Z,'s',1,{},.02);break}
 case'nhan':add(A,'n',-1);add(K,'b',-1);add(Z,'n',1,{k:.5,pill:P.a,fill:['#14110c']},.2);break;
 case'hoa':add(A,'n',0,{k:.5,tr:.12,lines:1});add(K,'b',0,{k:1.15});add(Z,'s',0,{k:1.1,star:1},.06);break;
 case'bac':add(A,'b',-1,{k:.78});add(K,'b',-1,{k:1.12},.12,.7);add(Z,'s',-1,{k:1.1},.02,1.6);break;
 case'vien':add(A,'n',0,{k:.52,tr:.08});add(K,'b',0,{k:1.1});add(Z,'n',0,{k:.52,tr:.08},.2);deco.push('goc');break;
 case'khoi':add(A,'n',-1);add(K,'b',-1,{k:1.05,box:st.colors?.a?[st.colors.a]:P.a,fill:['#15100a']},.2);add(Z,'s',1,{},.06);break;
 case'dau':{const k=mk(K,'b',{k:1.7});add(A,'s',-1,{k:1.05});rows.push({items:[k],al:-1,dx:0,g:-.04*U});add(Z,'n',1,{tr:.05},.14);break}}
 // đặt vị trí
 let y=0,mw=0;rows.forEach(r=>{r.w=r.items.reduce((s,p)=>s+p.w,0)+(r.sp||0)*(r.items.length-1);if(r.col){r.cw=Math.max(...r.col.map(p=>p.w));r.w+=r.cw+r.sp}mw=Math.max(mw,r.w+Math.abs(r.dx))});
 const pcs=[];rows.forEach((r,i)=>{const a=Math.max(...r.items.map(p=>p.a)),d=Math.max(...r.items.map(p=>p.d)),pad=r.items.some(p=>p.pill||p.box)?.12*U:0;y+=i?r.g+pad:pad;let x=r.al<0?0:r.al>0?mw-r.w:(mw-r.w)/2;x=Math.max(0,Math.min(mw-r.w,x+(r.al>=0&&r.al>0?-0:r.dx)));
  if(r.col){const h=r.col.reduce((s,p)=>s+p.a+p.d,0)+.1*U*(r.col.length-1);let cy=y+Math.max(0,(a+d-h)/2);r.col.forEach(p=>{p.x=x+r.cw-p.w;p.y=cy+p.a;cy+=p.a+p.d+.1*U;pcs.push(p)});x+=r.cw+r.sp}
  r.items.forEach(p=>{p.x=x;p.y=y+a;x+=p.w+(r.sp||0);pcs.push(p)});y+=a+d+pad});
 let h=y;const k=Math.min(1,maxW/mw,H*(H>W?.4:.62)/h);
 const cx=W*(st.x??.5),top=Math.max(H*.03,Math.min(H*.97-h*k,H*(st.y??.74)-h*k/2)),lx=Math.max(W*.04,Math.min(W*.96-mw*k,cx-mw*k/2));
 return{T,P,U:U*k,k,pcs,deco,x:lx,y:top,w:mw*k,h:h*k,lw:mw,lh:h,W,H}}

const ease=p=>1-Math.pow(1-p,3),back=p=>1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const D={rise:.26,wipe:.42,pop:.3,fade:.3};
function kind(p,st){const a=st.anim||'mau';if(a==='khong')return null;if(a==='truot')return'rise';if(a==='mo')return'fade';if(a==='bat')return'pop';return p.plain?'fade':p.role==='s'?'wipe':p.role==='b'?'pop':'rise'}
function grad(ctx,c,y0,y1,x0,x1){if(c.length<2)return c[0];const g=ctx.createLinearGradient(x0||0,y0,x1||0,y1);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)))}
function txt(ctx,p,q,x,y){ctx.font=cssF(p.font,p.size);ctx.letterSpacing=p.tr?p.tr+'px':'0px';if(p.stroke){ctx.save();ctx.shadowColor='transparent';ctx.lineJoin='round';ctx.lineWidth=p.size*.14;ctx.strokeStyle='#0b0b0d';ctx.strokeText(q.t,x,y);ctx.restore()}ctx.fillText(q.t,x,y);ctx.letterSpacing='0px'}

/* t: giây trên timeline; tm(word)->[s,e] trên timeline; end: lúc câu biến mất */
/* bóng đổ của canvas không tự co theo tỉ lệ, nên nhân tay với Z0 */
let Z0=1;
function drawLine(ctx,L,st,t,tm,end){
 const M=ctx.getTransform();Z0=Math.hypot(M.a,M.b);
 const{pcs,T,P}=L,times=pcs.map(p=>p.words.map(q=>tm(q.src))),t0=Math.min(...times.flat().map(a=>a[0]));
 let out=1;if((st.anim||'mau')!=='khong')out=cl((end-t)/.12);
 ctx.save();ctx.globalAlpha=out;
 if(st.nen&&st.nen!=='khong')drawNen(ctx,st.nen,L,st.nenColor||P.a[1],out*((st.anim==='khong')?1:cl((t-t0+.05)/.2)));
 ctx.translate(L.x,L.y);ctx.scale(L.k,L.k);
 if(T.skew){ctx.transform(1,0,-T.skew,1,T.skew*L.lh/2,0)}
 ctx.textBaseline='alphabetic';ctx.textAlign='left';
 pcs.forEach((p,pi)=>{const ts=times[pi],ps=Math.min(...ts.map(a=>a[0])),kd=kind(p,st),A=ctx.globalAlpha;
  const sh=()=>{if(p.pill||p.box){ctx.shadowColor='transparent';return}if(st.glow){ctx.shadowColor=(p.fill[1]||p.fill[0]);ctx.shadowBlur=Z0*p.size*.38*L.k;ctx.shadowOffsetY=0}else if(st.shadow!==false){ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=Z0*p.size*.16*L.k;ctx.shadowOffsetY=Z0*p.size*.035*L.k}};
  const f=grad(ctx,p.fill,p.y-p.a,p.y+p.d*.6);
  if(p.pill||p.box){const a=kd?ease(cl((t-ps+.04)/.22)):t>=ps?1:0;if(a>0){ctx.save();ctx.globalAlpha=A*a;ctx.fillStyle=grad(ctx,p.pill||p.box,p.y-p.a,p.y+p.d);const m=L.lh?.2*p.size:0;ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=Z0*p.size*.2*L.k;rr(ctx,p.x-m*1.2,p.y-p.a-m*.7,(p.w+m*2.4)*(p.box?a:1),p.a+p.d+m*1.4,p.pill?p.size*.28:p.size*.08);ctx.fill();ctx.restore()}}
  if(p.lines||p.star){const a=kd?ease(cl((t-ps)/.45)):1;if(t>=ps&&a>0){ctx.save();ctx.globalAlpha=A*a*.9;ctx.strokeStyle=ctx.fillStyle=P.a[0];ctx.lineWidth=Math.max(1.5,p.size*.045);const my=p.y-p.a*.42,g=p.size*.5,len=Math.min(p.size*1.6,L.lw*.16)*a;
    if(p.lines){ctx.beginPath();ctx.moveTo(p.x-g,my);ctx.lineTo(p.x-g-len,my);ctx.moveTo(p.x+p.w+g,my);ctx.lineTo(p.x+p.w+g+len,my);ctx.stroke()}
    else for(const sx of[p.x-g*.8,p.x+p.w+g*.8]){const r=p.size*.15*a;ctx.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,R=i%2?r*.3:r;ctx.lineTo(sx+Math.sin(q)*R,my-Math.cos(q)*R)}ctx.fill()}ctx.restore()}}
  if(kd==='wipe'){const a=ease(cl((t-ps)/D.wipe));if(a<=0)return;ctx.save();if(a<1){const m=p.size*.9,w=p.w+2*m;ctx.beginPath();ctx.rect(p.x-m,p.y-p.a-m,w*a,p.a+p.d+2*m);ctx.clip()}ctx.globalAlpha=A*cl(a*2);sh();ctx.fillStyle=f;p.words.forEach(q=>txt(ctx,p,q,p.x+q.x,p.y));ctx.restore();return}
  p.words.forEach((q,i)=>{const[s,e]=ts[i],now=T.kara&&t>=s&&t<(ts[i+1]?.[0]??(e+.3));if(t<s-1e-4&&!(T.kara))return;
   const a0=T.kara?cl((t-t0)/.15+.001):cl((t-s)/(D[kd]||1)),a=kd?ease(a0):1;if(a<=0)return;ctx.save();ctx.globalAlpha=A*(kd==='pop'?cl(a*1.6):a);const x=p.x+q.x;
   if(kd==='rise')ctx.translate(0,(1-a)*p.size*.42);
   if(kd==='pop'&&a0<1){const z=.72+.28*back(a0),mx=x+q.w/2,my=p.y-p.a/2;ctx.translate(mx,my);ctx.scale(z,z);ctx.translate(-mx,-my)}
   if(now&&T.kara==='box'){ctx.fillStyle=st.colors?.s||T.em;rr(ctx,x-p.size*.13,p.y-p.a-p.size*.09,q.w+p.size*.26,p.a+p.d+p.size*.18,p.size*.16);ctx.fill()}
   sh();ctx.fillStyle=q.fill?grad(ctx,q.fill,p.y-p.a,p.y):now&&T.kara==='color'?(st.colors?.s||T.em):f;txt(ctx,p,q,x,p.y);ctx.restore()})});
 if(L.deco.includes('goc')){const a=ease(cl((t-t0)/.4));if(a>0){const m=L.U/L.k*.38,l=L.U/L.k*.55*a;ctx.globalAlpha=out*a;corners(ctx,-m,-m,L.lw+2*m,L.lh+2*m,l,P.a[0],L.U/L.k*.035)}}
 ctx.restore()}
function corners(ctx,x,y,w,h,l,c,lw){ctx.strokeStyle=c;ctx.lineWidth=Math.max(1.5,lw);ctx.beginPath();for(const[a,b,i,j]of[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){ctx.moveTo(a+i*l,b);ctx.lineTo(a,b);ctx.lineTo(a,b+j*l)}ctx.stroke()}
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
function drawNen(ctx,k,L,c,al){if(al<=0)return;const u=L.U,px=u*.55,py=u*.42,x=L.x-px,y=L.y-py,w=L.w+px*2,h=L.h+py*2;ctx.save();ctx.globalAlpha=al;
 const G=(...s)=>{const g=ctx.createLinearGradient(x,y,x,y+h);s.forEach(([p,q])=>g.addColorStop(p,q));return g};
 const glass=(r,st,line)=>{ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=Z0*u*.4;ctx.shadowOffsetY=Z0*u*.08;rr(ctx,x,y,w,h,r);ctx.fillStyle=G(...st);ctx.fill();ctx.shadowColor='transparent';ctx.strokeStyle=line;ctx.lineWidth=Math.max(1.5,u*.025);ctx.stroke();const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.1)');ctx.fillStyle=g;ctx.fill()};
 const neon=(r)=>{rr(ctx,x,y,w,h,r);ctx.fillStyle=rgba(c,.14);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=u*.05;ctx.shadowColor=c;for(const b of[.7,.3]){ctx.shadowBlur=Z0*u*b;ctx.stroke()}ctx.shadowColor='transparent';ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=u*.016;ctx.stroke()};
 const ball=(r)=>{ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=Z0*u*.35;ctx.shadowOffsetY=Z0*u*.12;rr(ctx,x,y,w,h,r);ctx.fillStyle=c;ctx.fill();ctx.shadowColor='transparent';ctx.fillStyle=G([0,'rgba(255,255,255,.5)'],[.45,'rgba(255,255,255,.05)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']);ctx.fill();rr(ctx,x+u*.08,y+u*.06,w-u*.16,h*.38,r*.8);ctx.fillStyle=G([0,'rgba(255,255,255,.35)'],[.4,'rgba(255,255,255,0)']);ctx.fill()};
 switch(k){
 case'kinhmau':glass(u*.4,[[0,rgba(c,.5)],[1,rgba(c,.3)]],'rgba(255,255,255,.55)');break;
 case'kinhtrang':glass(u*.4,[[0,'rgba(255,255,255,.34)'],[1,'rgba(255,255,255,.16)']],'rgba(255,255,255,.7)');break;
 case'toi':glass(u*.4,[[0,'rgba(12,14,20,.62)'],[1,'rgba(12,14,20,.48)']],'rgba(255,255,255,.22)');break;
 case'bong3d':ball(h/2);break;case'the3d':ball(u*.3);break;
 case'nutneon':neon(h/2);break;case'khungneon':neon(u*.22);break;
 case'khunggoc':ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x,y,w,h);corners(ctx,x,y,w,h,u*.6,c,u*.06);break;
 case'chat':{ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=Z0*u*.3;ctx.shadowOffsetY=Z0*u*.08;ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,Math.min(u*.45,h/2));const a=x+u*.6,b=y+h;ctx.moveTo(a,b-1);ctx.lineTo(a-u*.35,b+u*.42);ctx.lineTo(a+u*.5,b-1);ctx.closePath();ctx.fill();break}
 case'dac':rr(ctx,x,y,w,h,u*.14);ctx.fillStyle=c;ctx.fill();break;
 case'giay':ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=Z0*u*.3;rr(ctx,x,y,w,h,u*.1);ctx.fillStyle='#fbf7ef';ctx.fill();break;
 case'chuyen':{const g=ctx.createLinearGradient(x,0,x+w,0);g.addColorStop(0,c);g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;rr(ctx,x,y,w,h,u*.14);ctx.fill();break}
 case'mo':{const y0=Math.max(0,y-u*1.6),y1=Math.min(L.H,y+h+u*1.6),g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,y0,L.W,y1-y0);break}}
 ctx.restore()}
/* thời điểm mọi hiệu ứng đã xong → khung giữ nguyên, xuất rất nhanh */
function settled(words,st,t,tm,end){const T=TPL[st.tpl]||TPL.basic1;const last=Math.max(...words.map(w=>tm(w)[0]));if(T.kara){let i=-1;words.forEach((w,j)=>{if(t>=tm(w)[0])i=j});const t0=tm(words[0])[0];return t>t0+.35&&t<end-.13&&(i<words.length-1||t<tm(words[i])[1]+.3-1e-3)?'k'+i:null}
 return t>=last+.5&&t<end-.13?'h':null}
/* ảnh mẫu cho thư viện */
function thumb(cv,id,st){const T=TPL[id],ctx=cv.getContext('2d'),W=cv.width,H=cv.height,ws=[];T.sample.forEach((s,i)=>s.split(' ').forEach(t=>ws.push({t,s:0,e:0,em:i===1?1:0})));ctx.clearRect(0,0,W,H);const L=layout(ctx,ws,{...st,tpl:id,scale:T.lay==='plain'?1.7:2.15,x:.5,y:.5},W,H);
 drawLine(ctx,L,{tpl:id,anim:'khong',shadow:false},9,()=>[0,1],99)}
