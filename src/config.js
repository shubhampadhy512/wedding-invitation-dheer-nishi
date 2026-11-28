// ──────────────────────────────────────────────
//  Edit the wedding details here
// ──────────────────────────────────────────────
export const BRIDE = "Eshwari";
export const GROOM = "Akhilan";
export const BRIDE_PARENTS = "D/O Jyoti & Sunil Anandrao Chaudhari";
export const GROOM_PARENTS = "S/O Nalini & M Singaravel";

// Pheras start at 5:30 PM IST on 12 December 2026
export const WEDDING_DATE = new Date("2026-12-12T17:30:00+05:30");

export const VENUE = "Novotel Mumbai, Juhu Beach";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(VENUE);

// Events section
export const EVENTS = [
  {
    date: "12th December 2026",
    items: ["Pheras \u2013 5:30 PM onwards"],
    venue: "Poolside Lawn, Novotel Mumbai, Juhu Beach",
  },
];
export const EVENT_ICONS = { Pheras: "\u{1F525}" };
