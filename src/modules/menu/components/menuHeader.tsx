import wreath from "@/assets/imgs/florada/brume-botanica-coroa.webp";

const MenuHeader = () => (
  <header className="grid place-items-center *:col-start-1 *:row-start-1">
    <img src={wreath} alt="" width={2000} height={1862} className="h-auto w-[min(52vw,14rem)]" />
    <h1 className="font-BrumeGrotesk-Medium text-[1.75rem] leading-none font-normal tracking-[-0.04em] md:text-[2rem] md:uppercase">
      Menu
    </h1>
  </header>
);

export default MenuHeader;
