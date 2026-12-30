import counter from "@/assets/imgs/galery/brume-balcao-1000.webp";
import stools from "@/assets/imgs/galery/brume-banquetas-1000.webp";
import bench from "@/assets/imgs/galery/brume-bench.webp";
import windowSeat from "@/assets/imgs/galery/brume-coffee-mug-1000.webp";
import espresso from "@/assets/imgs/galery/brume-espresso-1000.webp";
import blackCoffee from "@/assets/imgs/galery/brume-goat.webp";
import tables from "@/assets/imgs/galery/brume-mesas-1000.webp";
import cup from "@/assets/imgs/galery/brume-window-1000.webp";

export type MenuItem = { name: string; note: string; price: string; image: string };

// Provisório: trocar itens, preços e fotos pelos reais.
export const MENU_GROUPS: { title: string; items: MenuItem[] }[] = [
  {
    title: "Espresso",
    items: [
      { name: "Espresso", note: "Short, dense, cherry finish", price: "R$ 8", image: espresso },
      { name: "Cortado", note: "Equal parts coffee and warm milk", price: "R$ 12", image: windowSeat },
      { name: "Cappuccino", note: "Silky foam, a touch of cocoa", price: "R$ 14", image: cup },
    ],
  },
  {
    title: "Slow coffee",
    items: [
      { name: "Pour over", note: "Bean of the week, brewed by the cup", price: "R$ 16", image: blackCoffee },
      { name: "Cold brew", note: "Steeped overnight, served over ice", price: "R$ 15", image: counter },
    ],
  },
  {
    title: "From the oven",
    items: [
      { name: "Croissant", note: "Butter, patience, many layers", price: "R$ 13", image: bench },
      { name: "Banana bread", note: "Toasted, with salted butter", price: "R$ 14", image: tables },
      { name: "Cheese bread", note: "Warm from the oven, three to a plate", price: "R$ 10", image: stools },
    ],
  },
];
