import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
const h=React.createElement;
function Sparkles(){
  const c=useRef();
  useEffect(()=>{
    if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    const cv=c.current,x=cv.getContext("2d");let W,H,raf;const P=[];
    const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener("resize",size);
    for(let i=0;i<38;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.6+Math.random()*1.8,s:.15+Math.random()*.4,ph:Math.random()*6,tw:.02+Math.random()*.03});
    const loop=()=>{x.clearRect(0,0,W,H);x.shadowColor="rgba(255,200,90,.9)";x.shadowBlur=8;
      P.forEach(p=>{p.y-=p.s;p.x+=Math.sin(p.ph)*.15;p.ph+=p.tw;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
        x.fillStyle=`rgba(255,214,120,${.25+.5*Math.abs(Math.sin(p.ph*2))})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
      raf=requestAnimationFrame(loop)};
    loop();return()=>{cancelAnimationFrame(raf);removeEventListener("resize",size)};
  },[]);
  return h("canvas",{ref:c,className:"gld","aria-hidden":true});
}

export default Sparkles;
