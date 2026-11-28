import { Fragment, useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks";
import { BRIDE, GROOM, VENUE, MAPS_URL, WEDDING_DATE } from "../config";

const TITLE = `${BRIDE} weds ${GROOM} \u2013 Wedding Celebrations`;
const IS_APPLE =
  typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
const enc = encodeURIComponent;

const APPLE_MAPS = "https://maps.apple.com/?q=" + enc(VENUE);
const GOOGLE_CAL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + enc(TITLE) +
  "&dates=20261212T120000Z/20261212T163000Z&location=" + enc(VENUE) +
  "&details=" + enc("With the blessings of our families.");
const OUTLOOK_CAL =
  "https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=" +
  enc(TITLE) + "&startdt=2026-12-12T12%3A00%3A00Z&enddt=2026-12-12T16%3A30%3A00Z&location=" + enc(VENUE);
const ICS = [
  "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN",
  "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:eshwari-akhilan-wedding-2026@invitation",
  "DTSTAMP:20261101T000000Z", "DTSTART:20261212T120000Z", "DTEND:20261212T163000Z",
  "SUMMARY:" + TITLE, "LOCATION:" + VENUE, "DESCRIPTION:With the blessings of our families.",
  "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:The wedding is tomorrow",
  "END:VALARM", "END:VEVENT", "END:VCALENDAR",
].join("\r\n");
const ICS_URI = "data:text/calendar;charset=utf-8," + enc(ICS);

// [icon, label, url, download filename?]
const SHEETS = {
  map: {
    title: "Open venue in",
    items: [
      ["\u{1F34E}", "Apple Maps \u2013 Novotel Juhu", APPLE_MAPS],
      ["\u{1F4CD}", "Google Maps \u2013 Novotel Juhu", MAPS_URL],
    ],
  },
  cal: {
    title: "Add to calendar",
    items: [
      [IS_APPLE ? "\u{1F34E}" : "\u{1F4E5}", IS_APPLE ? "Apple Calendar (iPhone / Mac)" : "Calendar file (.ics)", ICS_URI, "Eshwari-Akhilan-Wedding.ics"],
      ["\u{1F5D3}\uFE0F", "Google Calendar", GOOGLE_CAL],
      ["\u{1F4E7}", "Outlook", OUTLOOK_CAL],
    ],
  },
};

/** Live countdown + "Open in Maps" / "Add to Calendar" sheets. */
export default function Countdown() {
  const ref = useRef();
  useReveal([ref]);
  const [sheet, setSheet] = useState(null);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e) => e.key === "Escape" && setSheet(null);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [sheet]);

  const remaining = () => Math.max(0, WEDDING_DATE - Date.now());
  const [ms, setMs] = useState(remaining);
  useEffect(() => {
    const id = setInterval(() => setMs(remaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.floor(ms / 1000);
  const units = [
    ["Days", Math.floor(total / 86400)],
    ["Hours", Math.floor((total % 86400) / 3600)],
    ["Minutes", Math.floor((total % 3600) / 60)],
    ["Seconds", total % 60],
  ];

  const current = sheet && SHEETS[sheet];
  // on non-Apple devices, push the Apple option to the bottom
  const items = current
    ? IS_APPLE
      ? current.items
      : [...current.items].sort(
          (a, b) => (/^(Apple|Calendar file)/.test(a[1]) ? 1 : 0) - (/^(Apple|Calendar file)/.test(b[1]) ? 1 : 0)
        )
    : [];

  return (
    <Fragment>
      <section className="s6" ref={ref}>
        <div className="cw">
          <div className="l6" style={{ "--i": 0 }}>{"\u{1FAB7}"}</div>
          <h3 style={{ "--i": 1 }}>Counting down to our big day</h3>
          <p style={{ "--i": 2 }}>
            Our families are delighted that you will join us for one of the happiest days of our lives
          </p>
          <div className="cdn" role="timer" aria-label="Countdown to the wedding" style={{ "--i": 3 }}>
            {units.map(([label, value]) => (
              <div key={label} className="cc">
                <span key={label === "Seconds" ? value : 0} className={label === "Seconds" ? "tk" : undefined}>
                  {String(value).padStart(2, "0")}
                </span>
                <small>{label}</small>
              </div>
            ))}
          </div>
          <p className="vn" style={{ "--i": 4 }}>Pheras: {VENUE}</p>
          <div className="br2" style={{ "--i": 5 }}>
            <button type="button" className="mp" onClick={() => setSheet("map")}>{"\u{1F4CD}"} Open in Maps</button>
            <button type="button" className="mp ghost" onClick={() => setSheet("cal")}>{"\u{1F4C5}"} Add to Calendar</button>
          </div>
          <p className="tg" style={{ "--i": 6 }}>{"#" + BRIDE + "Weds" + GROOM}</p>
        </div>
      </section>

      {current ? (
        <div className="shbd" onClick={() => setSheet(null)}>
          <div className="shx" role="dialog" aria-modal="true" aria-label={current.title} onClick={(e) => e.stopPropagation()}>
            <p className="sht">{current.title}</p>
            {items.map((it, i) => (
              <a
                key={it[1]}
                className={"opt" + (i === 0 ? " pri" : "")}
                href={it[2]}
                target={it[3] ? undefined : "_blank"}
                rel="noopener noreferrer"
                download={it[3] || undefined}
                onClick={() => setTimeout(() => setSheet(null), 400)}
              >
                <span className="oi" aria-hidden="true">{it[0]}</span>
                {it[1]}
              </a>
            ))}
            <button type="button" className="cx" onClick={() => setSheet(null)}>Cancel</button>
          </div>
        </div>
      ) : null}
    </Fragment>
  );
}
