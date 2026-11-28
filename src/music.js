import musicUrl from "./assets/music.mp3";

let audio = null;
let playing = false;

export function prepareMusic() {
  if (audio) return;
  try {
    audio = new Audio(musicUrl);
    audio.loop = true;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "");
    audio.setAttribute("webkit-playsinline", "");
    audio.volume = 1;
    audio.load();
    // pause when the tab is hidden, resume when visible again
    document.addEventListener("visibilitychange", () => {
      if (!playing) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    });
  } catch {
    /* audio not available */
  }
}

export function startMusic() {
  prepareMusic();
  if (!audio) return;
  playing = true;
  const p = audio.play();
  if (p && p.catch) {
    // autoplay blocked: retry on the next touch / click
    p.catch(() => {
      const retry = () => {
        audio.play().catch(() => {});
        ["touchend", "click"].forEach((ev) => document.removeEventListener(ev, retry));
      };
      ["touchend", "click"].forEach((ev) => document.addEventListener(ev, retry));
    });
  }
}
