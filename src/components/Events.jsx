import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "../config.js";
import {useParallax,useOnce} from "../hooks.js";
const h=React.createElement;
const EV=[["11th December 2026",["Haldi – 3 PM onwards","DJ Night – 7:30 PM onwards"],"Jade Banquet, The Fern Mumbai, Goregaon"],["12th December 2026",["Pheras – 5:30 PM onwards"],"Poolside Lawn, Novotel Mumbai, Juhu Beach"]];
const IC={Haldi:"🏵️","DJ":"🪩",Pheras:"🔥"};
function Events(){
  const s=useRef();useOnce([s]);
  const L=(i,c,x)=>h("p",{className:c,style:{"--i":i}},x);
  return h("section",{className:"s4",ref:s},
    h("h3",{className:"et"},"Events"),
    h("div",{className:"cn"},
      h("div",{className:"ev",style:{"--i":0}},h("small",null,"Celebrations")),
      EV.map((e,i)=>h(React.Fragment,{key:i},
        L(1+i*2,"dy",e[0]),
        h("p",{style:{"--i":2+i*2}},e[1].map((x,j)=>h(React.Fragment,{key:j},j?h("br"):null,(IC[x.split(" ")[0]]||"✦")+" "+x)),e[2]?[h("br",{key:"b"}),h("i",{key:"i"},e[2])]:null)))));
}

export default Events;
