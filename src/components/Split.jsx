import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM} from "../config.js";
import {MOM} from "../photos.js";
const h=React.createElement;
// album pages: the cover is the photo that joins together, then the pages turn
const PG=MOM.map(s=>({s,o:"50% 50%"}));
const ORIG=PG.map((_,i)=>i);
function Split(){
  const f=useRef(),tm=useRef([]),busy=useRef(false);
  const[vis,setVis]=useState(false),[alb,setAlb]=useState(false),[order,setOrder]=useState(ORIG),[fl,setFl]=useState(false),[nt,setNt]=useState(false);
  const later=(fn,ms)=>{const t=setTimeout(fn,ms);tm.current.push(t)};
  const turn=()=>{
    if(busy.current)return;busy.current=true;setFl(true);
    later(()=>{setNt(true);setOrder(o=>[...o.slice(1),o[0]]);setFl(false);later(()=>{setNt(false);busy.current=false},60)},1450);
  };
  useEffect(()=>{
    const o=new IntersectionObserver(e=>{const r=e[0].intersectionRatio;if(r>.35)setVis(true);else if(r<.08)setVis(false)},{threshold:[0,.08,.35]});
    o.observe(f.current);return()=>o.disconnect();
  },[]);
  useEffect(()=>{
    if(!vis){tm.current.forEach(clearTimeout);tm.current=[];busy.current=false;setAlb(false);setFl(false);setNt(false);setOrder(ORIG);return}
    const t=setTimeout(()=>setAlb(true),2900);return()=>clearTimeout(t);
  },[vis]);
  useEffect(()=>{if(!alb)return;const iv=setInterval(turn,3600);return()=>clearInterval(iv)},[alb]);
  return h("section",{className:"s7"},
    h("h3",{className:"t7"},"Our Moments"),
    h("div",{className:"sp7"+(vis?" in":"")+(alb?" alb":""),ref:f,role:"img","aria-label":"Photo album of the couple",onClick:()=>{if(alb)turn()}},
      h("div",{className:"ph pl"}),h("div",{className:"ph pr"}),
      h("div",{className:"pgs"},order.map((idx,pos)=>h("div",{key:idx,className:"pg"+(pos===0&&fl?" flip":"")+(nt?" nt":""),style:{zIndex:PG.length-pos}},
        h("div",{className:"pgi",style:{backgroundImage:`url("${PG[idx].s}")`,backgroundPosition:PG[idx].o}})))),
      h("div",{className:"spine7"}),h("div",{className:"sm7"}),
      h("div",{className:"cap7"},h("p",{className:"c1"},BRIDE+" ♥ "+GROOM),h("p",{className:"c2"},alb?"Tap to turn the page":"A few of our favourite moments"))));
}

export default Split;
