import BranchFan from "@/shared/components/branchFan";
import RollText from "@/shared/components/ui/rollText";
import { Photo, type PhotoProps } from "./photo";
import { SectionLabel } from "@/shared/components/sectionLabel";
import { StepTitle } from "./stepTitle";
import branch from "@/assets/imgs/florada/brume-botanica-faixa.webp";
import flower from "@/assets/imgs/florada/brune-botanica-florada-1.webp";
import windowSeat from "@/assets/imgs/galery/brume-coffee-mug-1000.webp";
import windowSeatLarge from "@/assets/imgs/galery/brume-coffee-mug.webp";
import cup from "@/assets/imgs/galery/brume-window-1000.webp";
import cupLarge from "@/assets/imgs/galery/brume-window.webp";

const PHOTOS: PhotoProps[] = [
  {
    src: windowSeat,
    srcSet: `${windowSeat} 1000w, ${windowSeatLarge} 2560w`,
    sizes: "(min-width: 48rem) 58vw, 100vw",
    alt: "Balcão de madeira junto à janela, com luz entrando pelas persianas",
    caption: "The window",
    hoverCaption: "Best seat in the house",
    height: 665,
    drift: 30,
    place: "col-span-6 md:col-span-7 md:col-start-6 md:row-start-1",
  },
  {
    src: cup,
    srcSet: `${cup} 1000w, ${cupLarge} 1800w`,
    sizes: "(min-width: 48rem) 25vw, 66vw",
    alt: "Cappuccino em xícara branca sobre o balcão de madeira",
    caption: "The cup",
    hoverCaption: "Still warm",
    height: 1501,
    drift: 70,
    place: "col-span-4 md:col-span-3 md:col-start-1 md:row-start-1 md:mt-[22vw]",
  },
];

export const Gallery = () => (
  <section
    id="galeria"
    data-theme="light"
    className="overflow-x-clip bg-background px-5 pt-16 text-foreground md:px-7 md:pt-24"
  >
    <div className="grid grid-cols-6 items-start gap-x-4 gap-y-14 md:grid-cols-12 md:gap-x-7">
      <SectionLabel className="col-span-6 -mb-11 md:col-span-5 md:col-start-1 md:row-start-1 md:mb-0">
        Our gallery
      </SectionLabel>
      {PHOTOS.map((photo) => (
        <Photo key={photo.src} {...photo} />
      ))}
    </div>

    <div className="relative -mx-5 mt-16 flex flex-col items-center pt-32 pb-40 md:-mx-7 md:mt-20 md:pt-56 md:pb-52">
      <BranchFan
        src={flower}
        width={1478}
        height={1500}
        drift={[-80, 60]}
        tilt={-55}
        className="[--w:7rem] top-0 right-[calc(var(--w)*-0.65)] md:[--w:min(20vw,18rem)]"
        imgClassName="origin-[50%_99%]"
      />
      <BranchFan
        src={branch}
        width={2400}
        height={698}
        drift={[80, -40]}
        className="[--w:12rem] bottom-8 left-[calc(var(--w)*-0.12)] md:[--w:min(36vw,34rem)] md:bottom-24"
        imgClassName="origin-[0%_50%]"
      />
      {/* Recuo que centraliza o conjunto, já que a segunda linha avança metade da primeira. */}
      <StepTitle first="Come for one" second="Stay for two" from="middle" className="-translate-x-1/4" />
      <a href="/menu" className="btn group relative mt-14 text-sm uppercase md:mt-20">
        <RollText>Discover our menu</RollText>
      </a>
    </div>
  </section>
);
