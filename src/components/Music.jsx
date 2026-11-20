// Background music. Phones only allow sound after a tap, so playback starts
// from the "Open Invitation" button. The track is turned into a blob URL first
// (iPhone Safari is unreliable with very large data: URLs).
const SRC="/music.mp3";
let audio=null,ready=false;
function toUrl(src){
  if(src.indexOf("data:")!==0)return src;
  try{const b=atob(src.split(",")[1]),a=new Uint8Array(b.length);
    for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
    return URL.createObjectURL(new Blob([a],{type:"audio/mpeg"}))}catch(e){return src}
}
export function prepMusic(){
  if(audio)return;
  try{audio=new Audio();audio.src=toUrl(SRC);audio.loop=true;audio.preload="auto";
    audio.setAttribute("playsinline","");audio.setAttribute("webkit-playsinline","");audio.volume=1;audio.load();
    document.addEventListener("visibilitychange",()=>{if(!ready)return;if(document.hidden)audio.pause();else audio.play().catch(()=>{})});
  }catch(e){}
}
export function startMusic(){
  prepMusic();if(!audio)return;
  ready=true;
  const p=audio.play();
  // if the browser blocked it, retry on the next tap anywhere
  if(p&&p.catch)p.catch(()=>{const r=()=>{audio.play().catch(()=>{});["touchend","click"].forEach(e=>document.removeEventListener(e,r))};["touchend","click"].forEach(e=>document.addEventListener(e,r))});
}
