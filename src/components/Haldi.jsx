import React,{useRef} from "react";
import {BRIDE,GROOM,MAPS_HALDI,HALDI_VENUE} from "../config.js";
import {useParallax,useOnce} from "../hooks.js";
const h=React.createElement;
function Haldi(){
  const s=useRef(),bg=useRef(),a=useRef();
  useParallax(s,bg);useOnce([a]);
  const L=(i,c,x)=>h("p",{className:c,style:{"--i":i}},x);
  return h("section",{className:"s2 hd",ref:s},
    h("div",{className:"bg2",ref:bg}),
    h("div",{className:"arch",ref:a},
      L(0,"hdi",h("img",{src:"/images/haldi-logo.png",alt:"Haldi ceremony",width:176,draggable:false})),
      L(1,"msg","Together with our families, we cordially invite you to the"),
      L(2,"hdt","Haldi"),
      L(3,"msg","of "+BRIDE+" & "+GROOM),
      L(4,"hdd","11th December 2026"),
      L(5,"hdm","3:00 PM onwards"),
      L(6,"hdv","Jade Banquet"),
      L(7,"hdl",HALDI_VENUE),
      h("a",{className:"mp hdb",style:{"--i":8},href:MAPS_HALDI,target:"_blank",rel:"noopener noreferrer"},"📍 Open in Maps")));
}
export default Haldi;
