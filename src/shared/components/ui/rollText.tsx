const LAYER =
  "block duration-400 ease-[cubic-bezier(.86,0,.07,1)] motion-safe:transition-transform";

/**
 * Texto que desce e dá lugar a uma cópia vinda de cima.
 * A altura de linha 1.5 cabe a Brume Grotesk inteira; menor que isso corta a cedilha.
 * O link ou botão em volta precisa da classe `group`.
 */
const RollText = ({ children }: { children: string }) => (
  <span className="relative block overflow-hidden leading-[1.5]">
    <span
      className={`${LAYER} motion-safe:group-hover:translate-y-full motion-safe:group-focus-visible:translate-y-full`}
    >
      {children}
    </span>
    <span
      aria-hidden="true"
      className={`${LAYER} absolute inset-0 -translate-y-full motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0`}
    >
      {children}
    </span>
  </span>
);

export default RollText;
