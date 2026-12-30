import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/shared/utils/useLenis";

type Props = {
  first: string;
  second: string;
  /** Onde a segunda linha começa em relação à primeira. */
  from: "end" | "middle";
  className?: string;
};

export const StepTitle = ({ first, second, from, className = "" }: Props) => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const title = SplitText.create("[data-title-line]", { type: "lines,chars", mask: "lines" });
        gsap.set(title.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
        gsap.from(title.chars, {
          yPercent: 130,
          duration: 0.6,
          ease: "power4.out",
          stagger: 0.018,
          scrollTrigger: { trigger: titleRef.current, start: "top 85%", once: true },
          onComplete: () => title.revert(),
        });
      });
    },
    { scope: titleRef },
  );

  return (
    <h2
      ref={titleRef}
      className={`w-max whitespace-nowrap [font-kerning:none] normal-case md:uppercase leading-[0.99] tracking-[-0.04em] text-[clamp(1.75rem,9vw,4rem)] md:text-[clamp(3rem,6.5vw,8rem)] font-normal font-BrumeGrotesk-Medium ${className}`}
    >
      <span data-title-line className="block">
        {first}
      </span>{" "}
      {/* Largura zero: só a primeira linha define a largura usada na porcentagem. */}
      <span className={`block w-0 ${from === "end" ? "ml-[100%]" : "ml-[50%]"}`}>
        <span data-title-line className="block w-max">
          {second}
        </span>
      </span>
    </h2>
  );
};
