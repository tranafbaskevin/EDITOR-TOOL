import create from'./ffmpeg-core.js';
let core,q,log=[];
onmessage=async({data:m})=>{try{
 if(m.init){q=m;core=create({mainScriptUrlOrBlob:'#'+btoa(JSON.stringify({wasmURL:URL.createObjectURL(new Blob([m.init],{type:'application/wasm'}))}))}).then(c=>{c.setLogger(x=>{log.push(x.message);if(log.length>20)log.shift()});return c});core.catch(()=>{});return}
 const c=await core;c.FS.writeFile('i.raw',m.raw);
 const r=c.exec('-f','rawvideo','-pix_fmt','rgba','-s',`${q.W}x${q.bh}`,'-r','30','-i','i.raw','-vf',`pad=${q.W}:${q.H}:0:${q.by}:color=black@0,scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le`,'-c:v','prores_ks','-profile:v','4444','-alpha_bits','16','-qscale:v','11','-vendor','apl0','-f','rawvideo','-y','o.bin');
 if(r)throw Error('Bộ nén chữ lỗi: '+log.slice(-3).join(' '));
 const o=c.FS.readFile('o.bin'),d=new DataView(o.buffer,o.byteOffset),packets=[];for(let p=0;p<o.length;){const n=d.getUint32(p);packets.push(o.slice(p,p+n));p+=n}
 if(packets.length!==m.n)throw Error('Bộ nén chữ thiếu khung');postMessage({packets},packets.map(p=>p.buffer))}catch(e){postMessage({error:String(e?.message||e)})}};
