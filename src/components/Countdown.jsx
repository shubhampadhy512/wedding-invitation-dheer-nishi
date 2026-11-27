import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,WEDDING,MAPS,MAPS_HALDI,HALDI_VENUE,WEDDING_VENUE} from "../config.js";
import {useParallax,useOnce} from "../hooks.js";
const h=React.createElement;
const VENUE=WEDDING_VENUE,WNAME=BRIDE+" weds "+GROOM+" – Wedding Celebrations";
const IOS=typeof navigator!=="undefined"&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1));
const Q=encodeURIComponent;
const APPLE_MAPS="https://maps.apple.com/?q="+Q(VENUE),APPLE_HALDI="https://maps.apple.com/?q="+Q(HALDI_VENUE),GOOGLE_MAPS=MAPS;
const GCAL="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+Q(WNAME)+"&dates=20261211T093000Z/20261212T163000Z&location="+Q(VENUE)+"&details="+Q("With the blessings of our families.");
const OCAL="https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject="+Q(WNAME)+"&startdt=2026-12-11T09%3A30%3A00Z&enddt=2026-12-12T16%3A30%3A00Z&location="+Q(VENUE);
const ICS=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT","UID:eshwari-akhilan-wedding-2026@invitation","DTSTAMP:20261101T000000Z","DTSTART:20261211T093000Z","DTEND:20261212T163000Z","SUMMARY:"+WNAME,"LOCATION:"+VENUE,"DESCRIPTION:With the blessings of our families.","BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Celebrations begin tomorrow","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
const ICS_HREF="data:text/calendar;charset=utf-8,"+Q(ICS);
const OPTS={
  map:{title:"Open venue in",items:[["🍎","Apple Maps – Novotel Juhu (Pheras)",APPLE_MAPS],["🍎","Apple Maps – The Fern Goregaon (Haldi, DJ Night)",APPLE_HALDI],["📍","Google Maps – Novotel Juhu (Pheras)",GOOGLE_MAPS],["📍","Google Maps – The Fern Goregaon (Haldi, DJ Night)",MAPS_HALDI]]},
  cal:{title:"Add to calendar",items:[[IOS?"🍎":"📥",IOS?"Apple Calendar (iPhone / Mac)":"Calendar file (.ics)",ICS_HREF,"Eshwari-Akhilan-Wedding.ics"],["🗓️","Google Calendar",GCAL],["📧","Outlook",OCAL]]}
};
function Countdown(){
  const s=useRef();useOnce([s]);
  const[sheet,setSheet]=useState(null);
  useEffect(()=>{if(!sheet)return;const k=e=>{if(e.key==="Escape")setSheet(null)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[sheet]);
  const calc=()=>Math.max(0,WEDDING-Date.now()),[ms,setMs]=useState(calc);
  useEffect(()=>{const t=setInterval(()=>setMs(calc()),1000);return()=>clearInterval(t)},[]);
  const q=Math.floor(ms/1000),u=[["Days",Math.floor(q/86400)],["Hours",Math.floor(q%86400/3600)],["Minutes",Math.floor(q%3600/60)],["Seconds",q%60]];
  const o=sheet&&OPTS[sheet],items=o?(IOS?o.items:[...o.items].sort((a,b)=>(/^(Apple|Calendar file)/.test(a[1])?1:0)-(/^(Apple|Calendar file)/.test(b[1])?1:0))):[];
  return h(React.Fragment,null,h("section",{className:"s6",ref:s},
    h("div",{className:"cw"},
      h("div",{className:"l6",style:{"--i":0}},"🪷"),
      h("h3",{style:{"--i":1}},"Counting down to our big day"),
      h("p",{style:{"--i":2}},"Our families are delighted that you will join us for one of the happiest days of our lives"),
      h("div",{className:"cdn",role:"timer","aria-label":"Countdown to the wedding",style:{"--i":3}},u.map(([l,v])=>h("div",{key:l,className:"cc"},h("span",{key:l==="Seconds"?v:0,className:l==="Seconds"?"tk":null},String(v).padStart(2,"0")),h("small",null,l)))),
      h("p",{className:"vn",style:{"--i":4}},"Pheras: Novotel Mumbai, Juhu Beach"),
      h("div",{className:"br2",style:{"--i":5}},h("button",{type:"button",className:"mp",onClick:()=>setSheet("map")},"📍 Open in Maps"),h("button",{type:"button",className:"mp ghost",onClick:()=>setSheet("cal")},"📅 Add to Calendar")),
      h("p",{className:"tg",style:{"--i":6}},"#"+BRIDE+"Weds"+GROOM))),
    o?h("div",{className:"shbd",onClick:()=>setSheet(null)},h("div",{className:"shx",role:"dialog","aria-modal":"true","aria-label":o.title,onClick:e=>e.stopPropagation()},
      h("p",{className:"sht"},o.title),
      items.map((it,k)=>h("a",{key:it[1],className:"opt"+(k===0?" pri":""),href:it[2],target:it[3]?undefined:"_blank",rel:"noopener noreferrer",download:it[3]||undefined,onClick:()=>setTimeout(()=>setSheet(null),400)},h("span",{className:"oi","aria-hidden":true},it[0]),it[1])),
      h("button",{type:"button",className:"cx",onClick:()=>setSheet(null)},"Cancel"))):null);
}

export default Countdown;
