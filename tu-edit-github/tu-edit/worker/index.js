// Tự Edit: phục vụ trang tĩnh, cổng nghe giọng nói và cổng AI sửa lời, đều khoá bằng mã.
import{sua,xem}from'./ai.js';
const J=(o,s=200)=>Response.json(o,{status:s,headers:{'cache-control':'no-store'}});
const TYPE={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',ttf:'font/ttf',wav:'audio/wav',bin:'application/octet-stream',txt:'text/plain; charset=utf-8'};
async function same(a,b){const e=new TextEncoder(),[x,y]=await Promise.all([a,b].map(t=>crypto.subtle.digest('SHA-256',e.encode(t))));const p=new Uint8Array(x),q=new Uint8Array(y);let d=0;for(let i=0;i<32;i++)d|=p[i]^q[i];return d===0}
/* Lấy trang và video công khai của TikTok, và file Google Drive đã mở cho bất kỳ ai có link. Facebook bắt đăng nhập với máy chủ nên không làm. Chỉ đi tới đúng các tên miền này, kể cả khi bị chuyển hướng. */
const NHA=/(^|\.)(drive\.google\.com|drive\.usercontent\.google\.com|tiktok\.com|tiktokcdn\.com|tiktokcdn-us\.com|tiktokcdn-eu\.com|tiktokv\.com|tiktokv\.us|tiktokv\.eu|byteoversea\.com|ibytedtos\.com)$/;
async function tai(r){let b;try{b=await r.json()}catch{return J({error:'Dữ liệu hỏng'},400)}
 const ck=new Map(String(b.c||'').slice(0,4000).split(/;\s*/).filter(x=>x.includes('=')&&!/[\r\n]/.test(x)).map(x=>[x.slice(0,x.indexOf('=')),x.slice(x.indexOf('=')+1)]));let u,o;
 try{u=new URL(b.u)}catch{return J({error:'Link không đúng'},400)}
 for(let i=0;i<8;i++){if(i&&u.hostname==='accounts.google.com')return J({error:'File hoặc thư mục Drive này chưa mở công khai. Trong Drive bấm Chia sẻ, chọn "Bất kỳ ai có đường liên kết", rồi dán lại link.'},403);if(u.protocol==='http:')u.protocol='https:';if(u.protocol!=='https:'||u.port||u.username||!NHA.test(u.hostname))return J({error:'Chỉ nhận link TikTok hoặc Google Drive'},400);
  const cdn=!/tiktok\.com$|^drive\.google\.com$/.test(u.hostname)||/^v\d+|webapp/.test(u.hostname),h={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36','accept-language':'vi,en;q=0.8',accept:cdn?'*/*':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'};
  if(cdn){if(/tiktok|byte/.test(u.hostname))h.referer='https://www.tiktok.com/'}else Object.assign(h,{'sec-fetch-mode':'navigate','sec-fetch-site':'none','sec-fetch-dest':'document','upgrade-insecure-requests':'1'});
  if(ck.size&&/tiktok|byte/.test(u.hostname))h.cookie=[...ck].map(([k,v])=>k+'='+v).join('; ');
  try{o=await fetch(u,{headers:h,redirect:'manual'})}catch{return J({error:'Không kết nối được tới '+u.hostname},502)}
  for(const c of o.headers.getSetCookie()){const m=c.match(/^([^=;]+)=([^;]*)/);if(m)ck.set(m[1],m[2])}
  const l=o.headers.get('location');if(o.status>=300&&o.status<400&&l){await o.body?.cancel();u=new URL(l,u);continue}break}
 if(!o.ok){await o.body?.cancel();return J({error:`${u.hostname} từ chối (${o.status})`,url:u.href},502)}
 const h={'content-type':'application/octet-stream','cache-control':'no-store','x-url':u.href,'x-loai':o.headers.get('content-type')||'','x-co':o.headers.get('content-length')||'','x-ten':encodeURIComponent((o.headers.get('content-disposition')||'').slice(0,900).toWellFormed()),'x-ck':[...ck].map(([k,v])=>k+'='+v).join('; ').slice(0,6000)};return new Response(o.body,{headers:h})}
export default{async fetch(r,env){const u=new URL(r.url);
 if(u.pathname==='/api/tai'){if(r.method!=='POST')return J({error:'Sai cách gọi'},405);if(!env.MA||!await same(r.headers.get('x-ma')||'',env.MA))return J({error:'Mã sử dụng chưa đúng'},401);return tai(r)}
 if(u.pathname==='/api/nghe'){if(r.method!=='POST')return J({error:'Sai cách gọi'},405);if(!env.MA||!await same(r.headers.get('x-ma')||'',env.MA))return J({error:'Mã sử dụng chưa đúng'},401);
  if(+(r.headers.get('content-length')||0)>4e6)return J({error:'Đoạn tiếng quá dài'},413);let b;try{b=await r.json()}catch{return J({error:'Dữ liệu hỏng'},400)}if(typeof b.audio!=='string'||b.audio.length>4e6)return J({error:'Thiếu tiếng'},400);
  const i={audio:b.audio,task:'transcribe',vad_filter:!!b.vad_filter,condition_on_previous_text:false,beam_size:b.beam_size===1?1:5};if(/^[a-z]{2}$/.test(b.language||''))i.language=b.language;if(b.initial_prompt)i.initial_prompt=String(b.initial_prompt).slice(0,400);
  try{return J(await env.AI.run('@cf/openai/whisper-large-v3-turbo',i))}catch(e){const m=String(e?.message||e);console.log(m);return/4006|neurons|allocation|limit/i.test(m)?J({error:'Hôm nay đã dùng hết lượt nghe miễn phí của Cloudflare. Mai thử lại nhé.'},429):J({error:'Máy nghe của Cloudflare đang lỗi, thử lại sau: '+m.slice(0,160)},502)}}
 if(u.pathname==='/api/sua'||u.pathname==='/api/xem'){const hinh=u.pathname==='/api/xem';if(r.method!=='POST')return J({error:'Sai cách gọi'},405);if(!env.MA||!await same(r.headers.get('x-ma')||'',env.MA))return J({error:'Mã sử dụng chưa đúng'},401);if(+(r.headers.get('content-length')||0)>(hinh?2.5e6:6e4))return J({error:'Dữ liệu gửi lên quá nặng'},413);let b;try{b=await r.json()}catch{return J({error:'Dữ liệu hỏng'},400)}
  try{return J(await(hinh?xem:sua)(env,b||{}))}catch(e){const m=String(e?.message||e);if(e?.ma)return J({error:m},e.ma);console.log(m);return/4006|neurons|allocation|limit/i.test(m)?J({error:'Hôm nay đã dùng hết lượt AI miễn phí của Cloudflare. Sau 7 giờ sáng mai (giờ Việt Nam) dùng lại được.',het:1},429):J({error:'AI của Cloudflare đang lỗi, thử lại sau: '+m.slice(0,160)},502)}}
 if(r.method!=='GET'&&r.method!=='HEAD')return new Response('',{status:405});
 const k=u.pathname==='/'?'index.html':decodeURIComponent(u.pathname.slice(1)),x=k.split('.').pop(),fix=/^(fonts|ff|sfx)\//.test(k);if(!TYPE[x])return new Response('Không có trang này',{status:404});
 const{value,metadata}=await env.TRANG.getWithMetadata(k,{type:'stream',cacheTtl:fix?86400:60});if(!value)return new Response('Không có trang này',{status:404});
 const h={'content-type':TYPE[x],etag:`"${metadata?.h}"`,'cache-control':fix?'public, max-age=604800':'no-cache','x-content-type-options':'nosniff','x-robots-tag':'noindex','referrer-policy':'no-referrer','x-frame-options':'DENY'};
 if((r.headers.get('if-none-match')||'').includes(metadata?.h)){await value.cancel();return new Response(null,{status:304,headers:h})}return new Response(r.method==='HEAD'?null:value,{headers:h})}};
