import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";

const ARROW =
  "col-start-1 row-start-1 transition-transform duration-(--dur) ease-(--ease)";

/** Botão de chamada: a base .btn com a seta em um círculo à direita. */
const CtaLink = ({ className = "", children, ...props }: ComponentProps<"a">) => (
  <a className={`btn group gap-4 pr-2 whitespace-nowrap ${className}`} {...props}>
    {children}
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center overflow-hidden rounded-full bg-on-primary text-primary"
    >
      <ArrowRight size={16} className={`${ARROW} group-hover:translate-x-8`} />
      <ArrowRight size={16} className={`${ARROW} -translate-x-8 group-hover:translate-x-0`} />
    </span>
  </a>
);

export default CtaLink;
