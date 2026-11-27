import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
import {useParallax,useOnce} from "../hooks.js";
const h=React.createElement;
function Petals({run}){
  const c=useRef();
  useEffect(()=>{
    if(!run||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    const cv=c.current,x=cv.getContext("2d");let W=cv.width=innerWidth,H=cv.height=innerHeight,P=[],t0=performance.now(),raf;
    const g=(a,b,y0,y1)=>{const q=x.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
    const rose=new Path2D("M0 -1C.9 -.9 1 .4 .2 1C.05 1.05 -.05 1.05 -.2 1C-1 .4 -.9 -.9 0 -1Z");
    const lot=new Path2D("M0 -1.3C.8 -.5 .7 .7 0 1.1C-.7 .7 -.8 -.5 0 -1.3Z");
    const fills=[[rose,g("#ff5a85","#a80f38",-1,1)],[rose,g("#ff9db8","#e0457b",-1,1)],[lot,g("#ff6fa5","#fff",-1.3,1.1)],[lot,g("#ffc4d8","#fffaf5",-1.3,1.1)]];
    const add=()=>{const k=Math.random()*4|0;P.push({x:Math.random()*W,y:-20,s:(k<2?7:9)+Math.random()*9,vy:1.4+Math.random()*2.4,ph:Math.random()*6,sw:.5+Math.random()*1.3,r:Math.random()*6,vr:(Math.random()-.5)*.08,f:fills[k]})};
    const loop=now=>{
      x.clearRect(0,0,W,H);
      if(now-t0<3500)for(let i=0;i<2;i++)add();
      P=P.filter(p=>{p.y+=p.vy;p.ph+=.03;p.x+=Math.sin(p.ph)*p.sw;p.r+=p.vr;
        x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(p.s,p.s*(.55+.45*Math.cos(p.ph*2)));x.fillStyle=p.f[1];x.fill(p.f[0]);x.restore();return p.y<H+30});
      if(now-t0<3500||P.length)raf=requestAnimationFrame(loop);else x.clearRect(0,0,W,H)};
    raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf);
  },[run]);
  return h("canvas",{ref:c});
}

export default Petals;
