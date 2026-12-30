import cocoa from "@/assets/imgs/florada/brume-botanica-cacau.webp";
import cinnamon from "@/assets/imgs/florada/brume-botanica-canela.webp";
import cherry from "@/assets/imgs/florada/brume-botanica-cereja-aberta.webp";
import orange from "@/assets/imgs/florada/brume-botanica-laranja.webp";

const PLANTS = [
  { src: orange, width: 1194, height: 1500, place: "top-[9%] -left-3" },
  { src: cocoa, width: 1500, height: 1482, place: "top-[24%] -right-3 -scale-x-100" },
  { src: cinnamon, width: 1174, height: 1500, place: "bottom-[14%] -left-3" },
  { src: cherry, width: 1500, height: 1395, place: "-right-3 bottom-[9%] -scale-x-100" },
];

/** Ocupam a sobra entre a coluna central (56rem) e a borda da tela; abaixo de xl não há espaço. */
const SidePlants = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 hidden [--w:min((100vw-56rem)*0.41,22rem)] xl:block"
  >
    {PLANTS.map(({ src, width, height, place }) => (
      <img
        key={src}
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        className={`absolute h-auto w-(--w) ${place}`}
      />
    ))}
  </div>
);

export default SidePlants;
