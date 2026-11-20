import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
import {MOM} from "../photos.js";
import {useParallax,useOnce} from "../hooks.js";
import Fireworks from "./Fireworks.jsx";
const h=React.createElement;
const HV=[["Day","02"],["Month","12"],["Year","2026"],["Time","10 AM"]];
const PICS=MOM.map(s=>({s,o:"50% 38%"}));
const HEART="M50 86C8 56 0 30 13 14 25 0 43 6 50 22 57 6 75 0 87 14c13 16 5 42-37 72z";
function Dates(){
  const s=useRef(),bg=useRef(),hb=useRef();
  const[hs,setHs]=useState([0,0,0,0]),[fx,setFx]=useState(false),[pi,setPi]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setPi(i=>(i+1)%PICS.length),4500);return()=>clearInterval(t)},[]);
  const lit=hs.every(Boolean);
  useParallax(s,bg);useOnce([hb]);
  useEffect(()=>{if(!lit)return;setFx(true);const m=setTimeout(()=>setFx(false),5800);return()=>clearTimeout(m)},[lit]);
  return h(React.Fragment,null,
    h("section",{className:"s2",ref:s},
      h("div",{className:"bg2",ref:bg}),h(Fireworks,{run:lit}),
      h("div",{className:"hb",ref:hb},
        h("svg",{width:0,height:0,style:{position:"absolute"},"aria-hidden":true},h("defs",null,h("linearGradient",{id:"hg",x1:0,y1:0,x2:0,y2:1},h("stop",{offset:"0",stopColor:"#d9234f"}),h("stop",{offset:"1",stopColor:"#7a0a26"})))),
        h("div",{className:"picw"},h("div",{className:"pic"},PICS.map((q,k)=>h("img",{key:k,className:k===pi?"on":"",src:q.s,style:{objectPosition:q.o},alt:"The couple together",width:600,height:800})))),
        h("div",{className:"lt"},"🪷"),
        h("h3",{className:"ttl"},"A Date to Remember"),
        h("div",{className:"hr"},HV.map(([l,v],i)=>h("button",{key:i,className:"ht"+(hs[i]?" on":""),"aria-label":hs[i]?l+" "+v:"Reveal "+l.toLowerCase(),onClick:()=>setHs(z=>z.map((n,k)=>k===i?1:n))},
          h("div",{className:"hv"},h("svg",{viewBox:"0 0 100 90"},h("path",{fill:"url(#hg)",d:HEART})),h("span",{className:"tx"},h("i",null,l),h("b",null,v))),hs[i]?h("span",{className:"pops","aria-hidden":true},[0,1,2,3,4,5].map(k=>h("i",{key:k,className:"pp",style:{"--a":(k*60-150)+"deg"}},"♥"))):null))),
        h("p",{className:"qt"},lit?"“A new chapter begins, with your blessings…”":"Tap each heart to reveal the date"))));
}

export default Dates;
