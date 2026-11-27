import React,{useRef} from "react";
import {MAPS_HALDI} from "../config.js";
import {useOnce} from "../hooks.js";
const h=React.createElement;
// DJ Night shares the Jade Banquet venue with the Haldi, so it uses the same map link.
function DJ(){
  const s=useRef();useOnce([s]);
  const L=(i,c,x)=>h("p",{className:c,style:{"--i":i}},x);
  return h("section",{className:"s8",ref:s,"aria-label":"DJ Night"},
    h("div",{className:"dj dtop"},
      L(0,"djt","DJ Night"),
      L(1,"djd","11th December 2026"),
      L(2,"djm","7:30 PM onwards")),
    h("div",{className:"dj dbot"},
      L(3,"djv","Jade Banquet"),
      L(4,"djl","The Fern Mumbai, Goregaon"),
      h("a",{className:"mp djb",style:{"--i":5},href:MAPS_HALDI,target:"_blank",rel:"noopener noreferrer"},"📍 Open in Maps")));
}
export default DJ;
