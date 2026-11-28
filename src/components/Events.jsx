import { Fragment, useRef } from "react";
import { useReveal } from "../hooks";
import { EVENTS, EVENT_ICONS } from "../config";

/** Events section – uses src/assets/bg-events.jpg as its background. */
export default function Events() {
  const ref = useRef();
  useReveal([ref]);

  const p = (i, cls, children) => (
    <p className={cls} style={{ "--i": i }}>{children}</p>
  );

  return (
    <section className="s4" ref={ref}>
      <h3 className="et">Events</h3>
      <div className="cn">
        <div className="ev" style={{ "--i": 0 }}>
          <small>Celebrations</small>
        </div>
        {EVENTS.map((ev, i) => (
          <Fragment key={i}>
            {p(1 + i * 2, "dy", ev.date)}
            <p style={{ "--i": 2 + i * 2 }}>
              {ev.items.map((item, j) => (
                <Fragment key={j}>
                  {j ? <br /> : null}
                  {(EVENT_ICONS[item.split(" ")[0]] || "\u2726") + " " + item}
                </Fragment>
              ))}
              {ev.venue ? [<br key="b" />, <i key="i">{ev.venue}</i>] : null}
            </p>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
