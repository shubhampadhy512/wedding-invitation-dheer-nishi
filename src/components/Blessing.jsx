import { useRef } from "react";
import { useParallax, useReveal } from "../hooks";
import { BRIDE, GROOM, BRIDE_PARENTS, GROOM_PARENTS } from "../config";
import ganesh from "../assets/ganesh.png";

/** Ganesh blessing + formal invitation text. */
export default function Blessing() {
  const section = useRef();
  const bg = useRef();
  const arch = useRef();
  useParallax(section, bg);
  useReveal([arch]);

  const line = (i, cls, children) => (
    <p className={cls} style={{ "--i": i }}>{children}</p>
  );

  return (
    <section className="s2" ref={section}>
      <div className="bg2" ref={bg} />
      <div className="arch" ref={arch}>
        {line(0, "om",
          <img className="gan" src={ganesh} alt="Shri Ganesh" width={637} height={745} draggable={false} />
        )}
        {line(1, "sh", [
          <span key="g" className="gn">{"\u0936\u094D\u0930\u0940 \u0917\u0923\u0947\u0936\u093E\u092F \u0928\u092E\u0903"}</span>,
          <span key="a" className="vs">
            {"\u0935\u0915\u094D\u0930\u0924\u0941\u0923\u094D\u0921 \u092E\u0939\u093E\u0915\u093E\u092F \u0938\u0942\u0930\u094D\u092F\u0915\u094B\u091F\u093F \u0938\u092E\u092A\u094D\u0930\u092D\u0964"}
            <br />
            {"\u0928\u093F\u0930\u094D\u0935\u093F\u0918\u094D\u0928\u0902 \u0915\u0941\u0930\u0941 \u092E\u0947 \u0926\u0947\u0935 \u0938\u0930\u094D\u0935\u0915\u093E\u0930\u094D\u092F\u0947\u0937\u0941 \u0938\u0930\u094D\u0935\u0926\u093E\u0965"}
          </span>,
        ])}
        {line(2, "msg", "Together with our families, we cordially invite you to the wedding of")}
        {line(4, "nm", BRIDE)}
        {line(5, "par", BRIDE_PARENTS)}
        {line(6, "and", "and")}
        {line(7, "nm", GROOM)}
        {line(8, "par", GROOM_PARENTS)}
        {line(9, "msg", "on 12th December 2026")}
      </div>
    </section>
  );
}
