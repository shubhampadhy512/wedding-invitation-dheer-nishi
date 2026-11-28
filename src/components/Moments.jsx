import { useEffect, useRef, useState } from "react";
import { BRIDE, GROOM } from "../config";
import { PHOTOS } from "../photos";

const ORDER = PHOTOS.map((_, i) => i);

/** "Our Moments" – a photo album whose pages turn on tap / automatically. */
export default function Moments() {
  const album = useRef();
  const timers = useRef([]);
  const busy = useRef(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);   // album "opened"
  const [order, setOrder] = useState(ORDER);
  const [flipping, setFlipping] = useState(false);
  const [settling, setSettling] = useState(false);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const turnPage = () => {
    if (busy.current) return;
    busy.current = true;
    setFlipping(true);
    later(() => {
      setSettling(true);
      setOrder((o) => [...o.slice(1), o[0]]);
      setFlipping(false);
      later(() => {
        setSettling(false);
        busy.current = false;
      }, 60);
    }, 1450);
  };

  // is the album on screen?
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const r = entries[0].intersectionRatio;
        if (r > 0.35) setVisible(true);
        else if (r < 0.08) setVisible(false);
      },
      { threshold: [0, 0.08, 0.35] }
    );
    io.observe(album.current);
    return () => io.disconnect();
  }, []);

  // reset when it leaves the screen, open after a short delay when it enters
  useEffect(() => {
    if (!visible) {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      busy.current = false;
      setReady(false);
      setFlipping(false);
      setSettling(false);
      setOrder(ORDER);
      return;
    }
    const t = setTimeout(() => setReady(true), 2900);
    return () => clearTimeout(t);
  }, [visible]);

  // auto turn pages
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(turnPage, 3600);
    return () => clearInterval(id);
  }, [ready]);

  return (
    <section className="s7">
      <h3 className="t7">Our Moments</h3>
      <div
        className={"sp7" + (visible ? " in" : "") + (ready ? " alb" : "")}
        ref={album}
        role="img"
        aria-label="Photo album of the couple"
        onClick={() => ready && turnPage()}
      >
        <div className="ph pl" />
        <div className="ph pr" />
        <div className="pgs">
          {order.map((idx, pos) => (
            <div
              key={idx}
              className={"pg" + (pos === 0 && flipping ? " flip" : "") + (settling ? " nt" : "")}
              style={{ zIndex: PHOTOS.length - pos }}
            >
              <div
                className="pgi"
                style={{ backgroundImage: `url("${PHOTOS[idx].src}")`, backgroundPosition: "50% 50%" }}
              />
            </div>
          ))}
        </div>
        <div className="spine7" />
        <div className="sm7" />
        <div className="cap7">
          <p className="c1">{BRIDE + " \u2665 " + GROOM}</p>
          <p className="c2">{ready ? "Tap to turn the page" : "A few of our favourite moments"}</p>
        </div>
      </div>
    </section>
  );
}
