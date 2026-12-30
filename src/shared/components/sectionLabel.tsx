import { useRef } from "react";
import { gsap, useGSAP } from "@/shared/utils/useLenis";

type Props = { children: string; className?: string; animated?: boolean };

export const SectionLabel = ({ children, className = "", animated = true }: Props) => {
  const labelRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!animated) return;
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-label]", {
          yPercent: 110,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: { trigger: labelRef.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: labelRef },
  );

  return (
    <h2
      ref={labelRef}
      className={`overflow-hidden font-BrumeGrotesk-Medium text-sm leading-[1.5] font-normal tracking-[-0.02em] uppercase ${className}`}
    >
      <span data-label className="block">
        ({children})
      </span>
    </h2>
  );
};
