// Quality levels and the choice that suits the device
export const TIERS={
low:{id:'low',name:'Rendah',aniso:2,fac:1024,ssr:0,shadow:1024,low:1,hero:'hero_lo',bot:'bot_lo',body:1024,head:1024,mantle:1024,cape:512,motor:1024,cx:20,cy:22,rx:46,ry:50,sub:4,samples:0,levels:4,rain:900,spl:50,parts:420,lights:1,pix:.95e6,min:.42},
mid:{id:'mid',name:'Sedang',aniso:4,fac:1024,ssr:0,shadow:1024,low:0,hero:'hero_lo',bot:'bot_lo',body:1024,head:1024,mantle:1024,cape:1024,motor:1024,cx:24,cy:28,rx:64,ry:68,sub:5,samples:2,levels:5,rain:1600,spl:90,parts:700,lights:1,pix:1.7e6,min:.5},
high:{id:'high',name:'Tinggi',sky:'max',aniso:8,fac:2048,ssr:1,shadow:2048,low:0,hero:'hero',bot:'bot',body:2048,head:2048,mantle:1024,cape:1024,motor:2048,cx:28,cy:32,rx:84,ry:90,sub:6,samples:4,levels:5,rain:2400,spl:140,parts:900,lights:2,pix:2.9e6,min:.5},
ultra:{id:'ultra',name:'Ultra',sky:'max',aniso:16,fac:2048,ssr:1,shadow:4096,low:0,hero:'hero',bot:'bot',body:2048,head:2048,mantle:2048,cape:2048,motor:2048,cx:30,cy:34,rx:96,ry:104,sub:6,samples:4,levels:6,rain:3400,spl:180,parts:1200,lights:2,pix:8.4e6,min:.6}};
export function pick(gl){let n='';try{const e=gl.getExtension('WEBGL_debug_renderer_info');n=e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}catch(_){}n=String(n);const touch=matchMedia('(pointer:coarse)').matches,mem=navigator.deviceMemory||8,m=/(\d{3,4})/.exec(n),k=m?+m[1]:0;let t='mid';
if(/SwiftShader|llvmpipe|Basic Render/i.test(n))t='low';
else if(/Adreno/i.test(n))t=k>=730||k>=660&&k<700?'high':k>=640&&k<700||k>=710?'mid':'low';
else if(/Immortalis|Mali-G7[12]\d|Mali-G6[12]5/i.test(n))t='high';else if(/Mali-G7[678]|Mali-G610|Mali-G615/i.test(n))t='mid';else if(/Mali/i.test(n))t='low';
else if(/Xclipse/i.test(n))t='high';else if(/PowerVR|IMG/i.test(n))t='low';
else if(/Apple/i.test(n)){const s=Math.min(screen.width,screen.height);t=!touch?'ultra':s>=700?'high':s>=390&&devicePixelRatio>=3&&s!=414?'high':'mid'}
else if(/RTX|Radeon RX|RX \d{4}|GTX 1[06]|GTX 9[78]|Quadro|Arc/i.test(n))t='ultra';else if(/NVIDIA|GeForce|Radeon|AMD/i.test(n))t='high';else if(/Iris|Intel/i.test(n))t='mid';else if(!touch)t='high';
if(mem<=3)t='low';else if(mem<=4&&t!='low')t='mid';
// what the chip can really draw into: half-float pictures and how many samples per pixel
const hf=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');let ms=0;try{const s=gl.getInternalformatParameter(gl.RENDERBUFFER,hf?gl.RGBA16F:gl.RGBA8,gl.SAMPLES);ms=s&&s.length?s[0]:0}catch(_){}return{t,gpu:n,hf:!!hf,ms,phone:touch&&Math.min(screen.width,screen.height)<700}}
