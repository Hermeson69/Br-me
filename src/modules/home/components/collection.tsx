import { Photo, type PhotoProps } from "./photo";
import { StepTitle } from "./stepTitle";
import counter from "@/assets/imgs/galery/brume-balcao-1000.webp";
import stools from "@/assets/imgs/galery/brume-banquetas-1000.webp";
import espresso from "@/assets/imgs/galery/brume-espresso-1000.webp";
import espressoLarge from "@/assets/imgs/galery/brume-espresso.webp";
import lamps from "@/assets/imgs/galery/brume-lampadas-1000.webp";
import lampsLarge from "@/assets/imgs/galery/brume-lampadas.webp";
import sign from "@/assets/imgs/galery/brume-letreiro-1000.webp";
import tables from "@/assets/imgs/galery/brume-mesas-1000.webp";

const PHOTOS: PhotoProps[] = [
  {
    src: espresso,
    srcSet: `${espresso} 1000w, ${espressoLarge} 2400w`,
    sizes: "(min-width: 48rem) 58vw, 100vw",
    alt: "Espresso in a black cup on a wooden table",
    caption: "Espresso",
    hoverCaption: "Short and intense",
    height: 667,
    drift: 30,
    place: "col-span-6 md:col-span-7 md:col-start-6 md:row-start-1",
  },
  {
    src: counter,
    alt: "Stools lined up along the counter",
    caption: "The counter",
    hoverCaption: "Pull up a stool",
    height: 1250,
    drift: 70,
    place: "col-span-3 md:col-start-1 md:row-start-1 md:mt-[22vw]",
  },
  {
    src: lamps,
    srcSet: `${lamps} 1000w, ${lampsLarge} 1600w`,
    sizes: "(min-width: 48rem) 33vw, 50vw",
    alt: "Filament lamps hanging over the room",
    caption: "The lights",
    hoverCaption: "Low and warm",
    height: 1250,
    drift: 50,
    place: "col-span-3 mt-20 md:col-span-4 md:col-start-8 md:row-start-2 md:mt-0",
  },
  {
    src: sign,
    alt: "Brûme sign on the storefront",
    caption: "The sign",
    hoverCaption: "Look up, you're here",
    height: 563,
    drift: 30,
    place: "col-span-5 col-start-2 md:col-span-5 md:col-start-2 md:row-start-2 md:mt-[14vw]",
  },
  {
    src: stools,
    alt: "Three wooden stools in front of the dark counter",
    caption: "The stools",
    hoverCaption: "Stay a little longer",
    height: 562,
    drift: 60,
    place: "col-span-4 md:col-start-1 md:row-start-3 md:mt-[18vw]",
  },
  {
    src: tables,
    alt: "Wooden tables on the sidewalk outside Brûme",
    caption: "The sidewalk",
    hoverCaption: "Coffee in the open air",
    height: 563,
    drift: 30,
    place: "col-span-6 md:col-span-7 md:col-start-6 md:row-start-3",
  },
];

export const Collection = () => (
  <section
    id="collection"
    data-theme="light"
    className="overflow-x-clip bg-background px-5 pt-28 pb-28 text-foreground md:px-7 md:pt-40 md:pb-48"
  >
    <StepTitle first="Moments" second="by the cup" from="end" />

    <div className="mt-16 grid grid-cols-6 items-start gap-x-4 gap-y-14 md:mt-28 md:grid-cols-12 md:gap-x-7 md:gap-y-[6vw]">
      {PHOTOS.map((photo) => (
        <Photo key={photo.src} {...photo} />
      ))}
    </div>
  </section>
);
