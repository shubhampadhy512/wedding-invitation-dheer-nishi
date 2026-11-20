import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
import {useParallax,useOnce} from "../hooks.js";
const h=React.createElement;
const EV=[["2nd December 2026",["Mayra – 10 AM onwards","Baarat – 3 PM","Sangeet Sandhya – 7 PM"],"Dinner will start by 5 PM."],["3rd December 2026",["Pheras – 8 AM","Vidai – 2 PM"]]];
const IC={Mayra:"🌼",Baarat:"🐎",Sangeet:"🎶",Pheras:"🔥",Vidai:"🪷"};
function Events(){
  const s=useRef();useOnce([s]);
  const L=(i,c,x)=>h("p",{className:c,style:{"--i":i}},x);
  return h("section",{className:"s4",ref:s},
    h("h3",{className:"et"},"Events"),
    h("div",{className:"cn"},
      h("div",{className:"ev",style:{"--i":0}},h("small",null,"Venue"),h("b",null,"Coconut Valley Resort, Kelwa")),
      EV.map((e,i)=>h(React.Fragment,{key:i},
        L(1+i*2,"dy",e[0]),
        h("p",{style:{"--i":2+i*2}},e[1].map((x,j)=>h(React.Fragment,{key:j},j?h("br"):null,(IC[x.split(" ")[0]]||"✦")+" "+x)),e[2]?[h("br",{key:"b"}),h("i",{key:"i"},e[2])]:null))),
      L(5,"nt","Note: There is no specific theme or colour code for any of the functions. Everyone is free to dress according to their preference.")));
}

export default Events;
