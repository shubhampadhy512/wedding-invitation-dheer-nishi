import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
const h=React.createElement;
function Splash({open,onOpen}){
  const[gone,setGone]=useState(false);
  useEffect(()=>{document.documentElement.classList.toggle("lock",!open);
    if(open){const t=setTimeout(()=>setGone(true),2000);return()=>clearTimeout(t)}},[open]);
  if(gone)return null;
  return h("div",{className:"spw"+(open?" open":"")},
    h("div",{className:"dor dl"}),h("div",{className:"dor dd"}),h("div",{className:"seam"}),
    h("div",{className:"sc"},
      h("div",{className:"mdl","aria-hidden":true},"🪷"),
      h("p",{className:"sk"},"Together with their families"),
      h("div",{className:"sn"},BRIDE,h("i",null,"&"),GROOM),
      h("p",{className:"sk"},"11 – 12 December 2026"),
      h("button",{className:"so",onClick:onOpen},"Open Invitation")));
}

export default Splash;
