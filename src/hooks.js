import { useEffect } from "react";

/** Moves a background layer slightly slower than the scroll (parallax). */
export function useParallax(sectionRef, layerRef) {
  useEffect(() => {
    let raf;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = sectionRef.current.getBoundingClientRect().top;
        layerRef.current.style.transform = `translateY(${-top * 0.12}px)`;
      });
    };
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
}

/** Adds the "in" class to each element once it scrolls into view. */
export function useReveal(refs) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.3 }
    );
    refs.forEach((r) => io.observe(r.current));
    return () => io.disconnect();
  }, []);
}
