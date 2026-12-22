import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";

const ARROW =
  "col-start-1 row-start-1 transition-transform duration-300 ease-[cubic-bezier(.76,0,.24,1)]";

/** Botão de chamada: bloco sólido com a seta em um quadrado à direita. */
const CtaLink = ({ className = "", children, ...props }: ComponentProps<"a">) => (
  <a
    className={`group inline-flex min-h-11 items-center gap-4 bg-foreground py-1.5 pr-1.5 pl-4 text-sm font-semibold whitespace-nowrap text-background transition-colors duration-300 ${className}`}
    {...props}
  >
    {children}
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center overflow-hidden bg-background text-foreground transition-colors duration-300"
    >
      <ArrowRight size={16} className={`${ARROW} group-hover:translate-x-8`} />
      <ArrowRight size={16} className={`${ARROW} -translate-x-8 group-hover:translate-x-0`} />
    </span>
  </a>
);

export default CtaLink;
