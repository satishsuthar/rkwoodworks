import { useEffect } from "react";

export default function useLenis() {
  useEffect(() => {
    let lenis;
    let raf;
    (async () => {
      const LenisMod = await import("@studio-freight/lenis");
      const Lenis = LenisMod.default || LenisMod;
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
      });
      const onFrame = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(onFrame);
      };
      raf = requestAnimationFrame(onFrame);
    })();
    return () => {
      cancelAnimationFrame(raf);
      if (lenis) lenis.destroy();
    };
  }, []);
}
