import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
const h=React.createElement;
function Progress(){
  const r=useRef();
  useEffect(()=>{const f=()=>{const m=document.documentElement.scrollHeight-innerHeight;r.current.style.transform=`scaleX(${m>0?Math.min(1,scrollY/m):0})`};
    addEventListener("scroll",f,{passive:true});f();return()=>removeEventListener("scroll",f)},[]);
  return h("div",{className:"prog",ref:r,"aria-hidden":true});
}

export default Progress;
