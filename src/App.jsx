import React,{useState,useEffect,useRef} from "react";
import {BRIDE,GROOM,PARENTS_BRIDE,PARENTS_GROOM,WEDDING,MAPS} from "./config.js";
import {useParallax,useOnce} from "./hooks.js";
import HeroFx from "./components/HeroFx.jsx";
import Petals from "./components/Petals.jsx";
import Sparkles from "./components/Sparkles.jsx";
import Feather from "./components/Feather.jsx";
import Progress from "./components/Progress.jsx";
import {startMusic,prepMusic} from "./components/Music.jsx";
import Splash from "./components/Splash.jsx";
import Invite from "./components/Invite.jsx";
import Split from "./components/Split.jsx";
import Dates from "./components/Dates.jsx";
import Events from "./components/Events.jsx";
import Countdown from "./components/Countdown.jsx";
const h=React.createElement;
prepMusic();
function App(){
  const[open,setOpen]=useState(false),[txt,setTxt]=useState(false);
  useEffect(()=>{if(!open)return;const t=setTimeout(()=>setTxt(true),4700);return()=>clearTimeout(t)},[open]);
  return h(React.Fragment,null,
    h(Progress),h(Sparkles),h(Feather,{show:open}),h(Splash,{open,onOpen:()=>{startMusic();setOpen(true)}}),h(Petals,{run:open?1:0}),
    h("main",{className:"hero"+(open?" go":"")+(txt?" txt":"")},
      h("div",{className:"bgimg",role:"img","aria-label":"Palace garden with peacocks and roses"}),h("div",{className:"vig","aria-hidden":true}),h(HeroFx),
      h("header",{className:"top"},h("span",null,"🪷"),h("b",null,"Our Wedding")),
      h("div",{className:"stage"},h("i",{className:"halo"}),h("i",{className:"rays"}),h("i",{className:"shade"}),h("img",{className:"walk",src:"/images/couple-walk.webp",alt:"The couple walking hand in hand",draggable:false}),h("i",{className:"fmist"})),
      h("div",{className:"copy"},
        h("p",{className:"lead fade",style:{animationDelay:"2.2s"}},"You are cordially invited to the wedding of"),
        h("div",{className:"names rise"},h("span",{className:"nw",style:{animationDelay:"1s,3.4s"}},BRIDE),h("i",null,"and"),h("span",{className:"nw",style:{animationDelay:"1.9s,3.6s"}},GROOM)),
        h("div",{className:"div fade",style:{animationDelay:"2.7s"}},"🪷"),
        h("p",{className:"tag fade",style:{animationDelay:"3s"}},"Two hearts… One beautiful journey…")),h("div",{className:"hint fade"},"⌄")),h(Invite),h(Dates),h(Split),h(Events),h(Countdown));
}

export default App;
