import { useEffect, useRef, useState } from "react";
import { useParallax, useReveal } from "../hooks";
import { PHOTOS } from "../photos";
import Fireworks from "./Fireworks";

const PARTS = [["Day", "12"], ["Month", "Dec"], ["Year", "2026"]];
const HEART = "M50 86C8 56 0 30 13 14 25 0 43 6 50 22 57 6 75 0 87 14c13 16 5 42-37 72z";

/** Tap three hearts to reveal the wedding date. */
export default function DateToRemember() {
  const section = useRef();
  const bg = useRef();
  const box = useRef();
  const [revealed, setRevealed] = useState([0, 0, 0]);
  const [, setCelebrating] = useState(false);
  const [photo, setPhoto] = useState(0);

  // rotate the couple photo
  useEffect(() => {
    const id = setInterval(() => setPhoto((p) => (p + 1) % PHOTOS.length), 4500);
    return () => clearInterval(id);
  }, []);

  const all = revealed.every(Boolean);
  useParallax(section, bg);
  useReveal([box]);

  useEffect(() => {
    if (!all) return;
    setCelebrating(true);
    const t = setTimeout(() => setCelebrating(false), 5800);
    return () => clearTimeout(t);
  }, [all]);

  return (
    <section className="s2" ref={section}>
      <div className="bg2" ref={bg} />
      <Fireworks run={all} />
      <div className="hb" ref={box}>
        <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <linearGradient id="hg" x1={0} y1={0} x2={0} y2={1}>
              <stop offset="0" stopColor="#d9234f" />
              <stop offset="1" stopColor="#7a0a26" />
            </linearGradient>
          </defs>
        </svg>

        <div className="picw">
          <div className="pic">
            {PHOTOS.map((p, i) => (
              <img
                key={i}
                className={i === photo ? "on" : ""}
                src={p.src}
                style={{ objectPosition: "50% 38%" }}
                alt="The couple together"
                width={600}
                height={800}
              />
            ))}
          </div>
        </div>

        <div className="lt">{"\u{1FAB7}"}</div>
        <h3 className="ttl">A Date to Remember</h3>

        <div className="hr">
          {PARTS.map(([label, value], i) => (
            <button
              key={i}
              className={"ht" + (revealed[i] ? " on" : "")}
              aria-label={revealed[i] ? label + " " + value : "Reveal " + label.toLowerCase()}
              onClick={() => setRevealed((r) => r.map((v, j) => (j === i ? 1 : v)))}
            >
              <div className="hv">
                <svg viewBox="0 0 100 90">
                  <path fill="url(#hg)" d={HEART} />
                </svg>
                <span className="tx">
                  <i>{label}</i>
                  <b>{value}</b>
                </span>
              </div>
              {revealed[i] ? (
                <span className="pops" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className="pp" style={{ "--a": n * 60 - 150 + "deg" }}>{"\u2665"}</i>
                  ))}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <p className="qt">
          {all ? "\u201CA new chapter begins, with your blessings\u2026\u201D" : "Tap each heart to reveal the date"}
        </p>
      </div>
    </section>
  );
}
