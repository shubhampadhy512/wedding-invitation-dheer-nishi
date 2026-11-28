import { useEffect, useState } from "react";
import { BRIDE, GROOM } from "../config";

/** Opening "doors" screen with the Open Invitation button. */
export default function Splash({ open, onOpen }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // lock page scroll until the invitation is opened
    document.documentElement.classList.toggle("lock", !open);
    if (open) {
      const t = setTimeout(() => setGone(true), 2000);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (gone) return null;
  return (
    <div className={"spw" + (open ? " open" : "")}>
      <div className="dor dl" />
      <div className="dor dd" />
      <div className="seam" />
      <div className="sc">
        <div className="mdl" aria-hidden="true">{"\u{1FAB7}"}</div>
        <p className="sk">Together with their families</p>
        <div className="sn">
          {BRIDE}
          <i>&amp;</i>
          {GROOM}
        </div>
        <p className="sk">12 December 2026</p>
        <button className="so" onClick={onOpen}>Open Invitation</button>
      </div>
    </div>
  );
}
