import pourOver from "@/assets/imgs/galery/brume-goat.webp";
import cheeseBread from "@/assets/imgs/menu/also.webp";
import bananaBread from "@/assets/imgs/menu/banana-bread.webp";
import croissant from "@/assets/imgs/menu/breand.webp";
import cortado from "@/assets/imgs/menu/cappucino-2.webp";
import cappuccino from "@/assets/imgs/menu/cappucino-3.webp";
import espresso from "@/assets/imgs/menu/cappucino.webp";
import coldBrew from "@/assets/imgs/menu/drink.webp";

export type MenuItem = { name: string; note: string; price: string; image: string };

export const MENU_GROUPS: { title: string; items: MenuItem[] }[] = [
  {
    title: "Espresso",
    items: [
      { name: "Espresso", note: "Short, dense, cherry finish", price: "R$ 8", image: espresso },
      { name: "Cortado", note: "Equal parts coffee and warm milk", price: "R$ 12", image: cortado },
      { name: "Cappuccino", note: "Silky foam, a touch of cocoa", price: "R$ 14", image: cappuccino },
    ],
  },
  {
    title: "Slow coffee",
    items: [
      { name: "Pour over", note: "Bean of the week, brewed by the cup", price: "R$ 16", image: pourOver },
      { name: "Cold brew", note: "Steeped overnight, served over ice", price: "R$ 15", image: coldBrew },
    ],
  },
  {
    title: "From the oven",
    items: [
      { name: "Croissant", note: "Butter, patience, many layers", price: "R$ 13", image: croissant },
      { name: "Banana bread", note: "Toasted, with salted butter", price: "R$ 14", image: bananaBread },
      { name: "Cheese bread", note: "Warm from the oven, served by the bowl", price: "R$ 10", image: cheeseBread },
    ],
  },
];
