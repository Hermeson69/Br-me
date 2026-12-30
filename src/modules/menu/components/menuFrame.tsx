const CORNERS = [
  "top-0 left-0",
  "top-0 right-0 -scale-x-100",
  "bottom-0 left-0 -scale-y-100",
  "right-0 bottom-0 -scale-100",
];

const EDGES = [
  "inset-x-16 top-0 h-[9px] border-y",
  "inset-x-16 bottom-0 h-[9px] border-y",
  "inset-y-16 left-0 w-[9px] border-x",
  "inset-y-16 right-0 w-[9px] border-x",
];

const SIDES = ["left-[4.5px] -translate-x-1/2", "right-[4.5px] translate-x-1/2"];

/** Moldura de linha dupla com cantos recortados; o pai precisa ser `relative`. */
const MenuFrame = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-border-strong">
    {CORNERS.map((position) => (
      <svg
        key={position}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        className={`absolute size-16 ${position}`}
      >
        <path d="M64 .5H32.5A32 32 0 0 1 .5 32.5V64" />
        <path d="M64 8.5H39.7A40 40 0 0 1 8.5 39.7V64" />
        <path d="M12 5l7 7-7 7-7-7z" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ))}
    {EDGES.map((position) => (
      <span key={position} className={`absolute border-current ${position}`} />
    ))}
    {SIDES.map((position) => (
      <span
        key={position}
        className={`absolute top-1/2 grid size-3 md:size-5 -translate-y-1/2 rotate-45 place-items-center border border-current bg-background ${position}`}
      >
        <span className="size-1 bg-current md:size-1.5" />
      </span>
    ))}
  </div>
);

export default MenuFrame;
