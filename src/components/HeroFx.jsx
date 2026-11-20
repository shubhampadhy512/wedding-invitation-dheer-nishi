import React from "react";
const h=React.createElement;
// [left %, start delay s, size px, rise time s]
const LAN=[[8,0,34,16],[24,4,24,20],[70,2,40,17],[86,7,28,22],[48,9,20,24],[60,12,32,19]];
// twinkles on the palace: [left %, top %, delay s]
const TW=[[38,15,0],[44,12,.8],[50,10,1.6],[56,12,.4],[62,15,1.2],[42,22,2],[58,22,.6],[50,19,1.4]];
function HeroFx(){
  return h("div",{className:"hfx","aria-hidden":true},
    h("div",{className:"glow"}),
    TW.map(([x,y,d],i)=>h("i",{key:"t"+i,className:"twk",style:{left:x+"%",top:y+"%",animationDelay:d+"s"}})),
    h("div",{className:"mist m1"}),h("div",{className:"mist m2"}),h("div",{className:"wtr"}),
    LAN.map(([x,d,s,t],i)=>h("i",{key:"l"+i,className:"lan",style:{left:x+"%",width:s,height:s*1.3,animationDuration:t+"s,"+(t/3.2)+"s",animationDelay:d+"s,"+d+"s"}})));
}

export default HeroFx;
