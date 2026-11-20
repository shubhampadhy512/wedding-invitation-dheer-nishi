import React,{useState,useEffect,useRef} from "react";
const h=React.createElement;
function Fireworks({run}){
  const c=useRef();
  useEffect(()=>{
    if(!run||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    const cv=c.current,x=cv.getContext("2d"),W=Math.min(innerWidth,520),H=innerHeight;
    cv.width=W;cv.height=H;cv.style.width=W+"px";cv.style.height=H+"px";cv.style.left=(innerWidth-W)/2+"px";
    let rk=[],pt=[],t=0,raf;const hues=[345,35,300,150,205,12],tm=[],t0=performance.now();
    const launch=l=>rk.push({x:W*(l?.04+Math.random()*.24:.72+Math.random()*.24),y:H,vy:-(H*.022+Math.random()*4),ty:H*(.1+Math.random()*.36),hue:hues[Math.random()*6|0]});
    const boom=r=>{const n=60+Math.random()*40|0,big=Math.random()<.3;for(let i=0;i<n;i++){const a=Math.PI*2*i/n,s=(big?2.4:1.4)+Math.random()*(big?3.6:2.8);pt.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,z:2.6,hue:r.hue+Math.random()*25})}};
    for(let i=0;i<6;i++)tm.push(setTimeout(()=>launch(i%2===0),i*90));
    const loop=()=>{t++;const live=performance.now()-t0<800;
      x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.25)";x.fillRect(0,0,W,H);x.globalCompositeOperation="source-over";
      if(live&&t%4===0)launch(t%8===0);
      rk=rk.filter(r=>{r.y+=r.vy;r.vy*=.994;pt.push({x:r.x,y:r.y,vx:(Math.random()-.5)*.6,vy:.7,l:.45,z:1.8,hue:35});if(r.y<=r.ty||r.vy>-2.4){boom(r);return false}return true});
      pt=pt.filter(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.06;q.vx*=.985;q.l-=.024;x.fillStyle=`hsla(${q.hue},95%,52%,${Math.max(q.l,0)})`;x.beginPath();x.arc(q.x,q.y,q.z,0,7);x.fill();return q.l>0});
      if(live||rk.length||pt.length)raf=requestAnimationFrame(loop);else x.clearRect(0,0,W,H)};
    loop();
    return()=>{cancelAnimationFrame(raf);tm.forEach(clearTimeout);x.clearRect(0,0,W,H)};
  },[run]);
  return h("canvas",{ref:c,className:"fw","aria-hidden":true});
}

export default Fireworks;
