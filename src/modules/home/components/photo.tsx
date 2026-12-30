import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";

export type PhotoProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption: string;
  hoverCaption: string;
  height: number;
  drift: number;
  place: string;
};

export const Photo = ({
  src,
  srcSet,
  sizes,
  alt,
  caption,
  hoverCaption,
  height,
  drift,
  place,
}: PhotoProps) => {
  const figureRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const figure = figureRef.current!;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const travel = () => drift * (window.innerWidth < 768 ? 0.3 : 1);

        gsap
          .timeline({
            defaults: { duration: 1.4, ease: "power4.inOut" },
            scrollTrigger: { trigger: figure, start: "top 85%", once: true },
          })
          .fromTo(
            "[data-frame]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)" },
            0,
          )
          .from("img", { scale: 1.25 }, 0)
          .from("[data-caption]", { yPercent: 110, duration: 0.9, ease: "power4.out" }, 0.9);

        gsap.fromTo(
          "[data-drift]",
          { y: travel },
          {
            y: () => -travel(),
            ease: "none",
            scrollTrigger: {
              trigger: figure,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const listeners = new AbortController();
      const { signal } = listeners;

      const frame = figure.querySelector<HTMLElement>("[data-frame]")!;
      const current = SplitText.create("[data-caption-out]", { type: "chars" });
      const next = SplitText.create("[data-caption-in]", { type: "chars" });

      gsap.set(next.elements, { autoAlpha: 1 });
      const swap = gsap
        .timeline({ paused: true, defaults: { duration: 0.6, ease: "power4.inOut", stagger: 0.018 } })
        .to(current.chars, { yPercent: -110 }, 0)
        .fromTo(next.chars, { yPercent: 110 }, { yPercent: 0 }, 0.08);

      let active = false;
      const show = (value: boolean) => {
        active = value;
        if (reduced.matches) swap.pause().progress(value ? 1 : 0);
        else if (value) swap.play();
        else swap.reverse();
      };

      frame.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && show(true), { signal });
      frame.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && show(false), { signal });
      frame.addEventListener(
        "click",
        () => window.matchMedia("(hover: none)").matches && show(!active),
        { signal },
      );

      return () => listeners.abort();
    },
    { scope: figureRef },
  );

  return (
    <figure ref={figureRef} className={place}>
      <div data-drift>
        <div data-frame className="overflow-hidden hover:cursor-pointer">
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={alt}
            width={1000}
            height={height}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 overflow-hidden font-BrumeGrotesk-Medium text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-[1.5] tracking-[-0.02em] whitespace-nowrap [font-kerning:none]">
          <div data-caption className="relative">
            <span data-caption-out className="block">
              {caption}
            </span>
            <span data-caption-in aria-hidden="true" className="invisible absolute inset-0">
              {hoverCaption}
            </span>
          </div>
        </figcaption>
      </div>
    </figure>
  );
};
