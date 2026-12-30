import { useRef, useState } from "react";
import Logo from "@/shared/components/logo";
import { pageReady, withLimit } from "@/shared/utils/pageReady";
import { getLenis, gsap, useGSAP } from "@/shared/utils/useLenis";

const STORAGE_KEY = "brume:loaded";

const LoadingScreen = () => {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(STORAGE_KEY));
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (!visible || !contextSafe) return;
      let active = true;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set("[data-bar]", { scaleX: 0 });
      const intro = gsap.from("[data-name]", {
        yPercent: 110,
        duration: reduced ? 0 : 1,
        ease: "power4.out",
      });

      const progress = contextSafe((ratio: number) => {
        gsap.to("[data-bar]", {
          scaleX: 0.1 + ratio * 0.75,
          duration: 0.8,
          ease: "power2.out",
          overwrite: true,
        });
      });

      const leave = contextSafe(() => {
        sessionStorage.setItem(STORAGE_KEY, "1");
        gsap
          .timeline({ delay: Math.max(0, intro.duration() - intro.time()) })
          .to("[data-bar]", { scaleX: 1, duration: 0.6, ease: "power2.inOut", overwrite: true })
          .to("[data-name]", { yPercent: 110, duration: 0.6, ease: "power4.in" })
          .to("[data-track]", { autoAlpha: 0, duration: 0.3 }, "<0.3")
          .to(
            scope.current,
            reduced
              ? { autoAlpha: 0, duration: 0.3 }
              : { yPercent: -100, duration: 1, ease: "power4.inOut" },
            "-=0.1",
          )
          .add(() => {
            getLenis()?.start();
            setVisible(false);
          });
      });

      const run = async () => {
        await Promise.resolve();
        if (!active) return;
        getLenis()?.stop();
        progress(0);
        await withLimit(
          pageReady((ratio) => active && progress(ratio)),
          8000,
        );
        if (active) leave();
      };
      run();

      return () => {
        active = false;
      };
    },
    { scope },
  );

  if (!visible) return null;

  return (
    <div
      ref={scope}
      data-overlay
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] overflow-hidden bg-curtain text-foreground"
    >
      <div data-track className="absolute inset-x-0 top-0 h-1 bg-foreground/20">
        <div data-bar className="h-full origin-left bg-foreground" />
      </div>
      <div className="absolute inset-x-5 bottom-0 translate-y-1/5 md:inset-x-7">
        <div data-name>
          <Logo className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
