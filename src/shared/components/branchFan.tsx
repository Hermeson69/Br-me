import { useRef } from "react";
import { gsap, useGSAP } from "@/shared/utils/useLenis";

// Graus entre os ramos: abrem de GAP até MAX_GAP conforme o scroll desce.
const GAP = 7.5;
const MAX_GAP = 15;
const SIDES = [-1, 1, 0];

type Props = {
  src: string;
  width: number;
  height: number;
  /** Percurso vertical em px no desktop; no celular vale 20%. */
  drift: [from: number, to: number];
  tilt?: number;
  className?: string;
  imgClassName?: string;
};

/** Três cópias do ramo na mesma célula, abertas em leque a partir da ponta do galho. */
const BranchFan = ({
  src,
  width,
  height,
  drift: [from, to],
  tilt = 0,
  className = "",
  imgClassName = "",
}: Props) => {
  const fanRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const travel = (value: number) => () => value * (window.innerWidth < 768 ? 0.2 : 1);

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: fanRef.current!.closest("section"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(fanRef.current, { y: travel(from) }, { y: travel(to) }, 0)
        .to("[data-side='-1']", { rotation: `-=${MAX_GAP - GAP}` }, 0)
        .to("[data-side='1']", { rotation: `+=${MAX_GAP - GAP}` }, 0);
    },
    { scope: fanRef },
  );

  return (
    <div
      ref={fanRef}
      className={`pointer-events-none absolute grid w-(--w) *:col-start-1 *:row-start-1 *:h-auto *:w-full ${className}`}
    >
      {SIDES.map((side) => (
        <img
          key={side}
          data-side={side}
          src={src}
          alt=""
          width={width}
          height={height}
          loading="lazy"
          className={imgClassName}
          style={{ rotate: `${side * GAP + tilt}deg` }}
        />
      ))}
    </div>
  );
};

export default BranchFan;
