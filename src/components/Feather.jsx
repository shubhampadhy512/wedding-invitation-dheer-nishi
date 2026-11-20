import React,{useState,useEffect,useRef} from "react";
const h=React.createElement;
// [section index, offset in screens, x, y, size, rotation, opacity]  (index -1 = very bottom of the page)
// sections in order: hero, invitation, date+hearts, photo split, events, countdown
const KS=[[0,0,.88,.16,.72,14,1],[1,-.5,.9,.3,.6,32,1],[1,0,.5,.5,1.55,-8,.55],[2,0,.1,.28,.85,-26,1],[3,0,.95,.12,.55,28,1],[4,0,.95,.6,.5,22,.8],[5,0,.13,.76,.65,-16,.9],[-1,0,.13,.76,.65,-16,.9]];
const INTRO=[.5,.4,2.2,0]; // big, centred when the invitation opens
const sm=t=>t*t*(3-2*t);
const eo=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function Feather({show}){
  const box=useRef(),t0=useRef(0);
  useEffect(()=>{
    let q,run=true;
    if(show)t0.current=performance.now();
    const f=()=>{
      const sy=scrollY,max=document.documentElement.scrollHeight-innerHeight;
      const tops=[...document.querySelectorAll("#root > main,#root > section")].map(e=>e.getBoundingClientRect().top+sy);
      const ks=KS.map(k=>{const t=k[0]<0?max:tops[k[0]];return t==null?null:[t+k[1]*innerHeight,...k.slice(2)]}).filter(Boolean).sort((a,b)=>a[0]-b[0]);
      let i=0;while(i<ks.length-2&&sy>ks[i+1][0])i++;
      const a=ks[i],b=ks[i+1],t=sm(Math.min(1,Math.max(0,(sy-a[0])/Math.max(1,b[0]-a[0])))),v=[0,...a.slice(1).map((n,k)=>n+(b[k+1]-n)*t)];
      let busy=false;
      if(show){const k=Math.min(1,Math.max(0,(performance.now()-t0.current-3000)/1700)),e=eo(k);busy=k<1;
        for(let j=0;j<4;j++)v[j+1]=INTRO[j]*(1-e)+v[j+1]*e;}
      const W=Math.min(innerWidth,520),H=Math.min(W*.55,270),w=H*.601,L=(innerWidth-W)/2,el=box.current;
      el.style.width=w+"px";el.style.height=H+"px";
      el.style.transform=`translate(${L+v[1]*W-w/2}px,${v[2]*innerHeight-H/2}px) rotate(${v[4]}deg) scale(${v[3]})`;
      el.style.opacity=v[5];
      if(busy&&run)q=requestAnimationFrame(f);
    };
    const g=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(f)};
    addEventListener("scroll",g,{passive:true});addEventListener("resize",g);f();
    return()=>{run=false;cancelAnimationFrame(q);removeEventListener("scroll",g);removeEventListener("resize",g)};
  },[show]);
  return h("div",{className:"fth",ref:box,"aria-hidden":true},
    h("div",{className:"fi"+(show?" in":"")},
      h("div",{className:"fs"},h("img",{src:"/images/feather.webp",alt:"",width:481,height:800}))));
}

export default Feather;
