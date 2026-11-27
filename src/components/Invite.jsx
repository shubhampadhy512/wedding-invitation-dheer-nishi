import React, { useState, useEffect, useRef } from "react";
import { BRIDE_FULL, GROOM_FULL, PARENTS_BRIDE, PARENTS_GROOM } from "../config.js";
import { useParallax, useOnce } from "../hooks.js";
const h = React.createElement;
function Invite() {
  const s = useRef(), bg = useRef(), a = useRef();
  useParallax(s, bg); useOnce([a]);
  const L = (i, c, txt) => h("p", { className: c, style: { "--i": i } }, txt);
  return h("section", { className: "s2", ref: s },
    h("div", { className: "bg2", ref: bg }),
    h("div", { className: "arch", ref: a },
      L(0, "om", h("img", { className: "gan", src: "/images/ganesha.png", alt: "Shri Ganesh", width: 637, height: 745, draggable: false })),
      L(1, "sh", [h("span", { key: "g", className: "gn" }, "श्री गणेशाय नमः"), h("span", { key: "a", className: "vs" }, "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।", h("br"), "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥")]),
      L(2, "msg", "Together with our families, we cordially invite you to the wedding of"),
      L(4, "nm", BRIDE_FULL), L(5, "par", PARENTS_BRIDE), L(6, "and", "and"), L(7, "nm", GROOM_FULL), L(8, "par", PARENTS_GROOM),
      L(9, "msg", "on 12th December 2026")));
}
export default Invite;