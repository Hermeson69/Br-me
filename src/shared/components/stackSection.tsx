import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/shared/utils/useLenis";

type Props = { id: string; className?: string; children: ReactNode };

const StackSection = ({ id, className = "", children }: Props) => {
  const wrapperRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const overlap = () => -parseFloat(getComputedStyle(wrapper).marginTop) || 0;

    gsap.fromTo(
      layerRef.current,
      { y: overlap },
      {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: () => `top bottom-=${overlap()}`,
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  });
  return (
    <section
      ref={wrapperRef}
      id={id}
      className="pointer-events-none relative motion-safe:-mt-[35svh]"
    >
      <div
        ref={layerRef}
        data-theme="light"
        className={`pointer-events-auto min-h-lvh bg-background text-foreground will-change-transform ${className}`}
      >
        {children}
      </div>
    </section>
  );
};

export default StackSection;
