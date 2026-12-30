import Layout from "@/layout/base";
import MenuFrame from "@/modules/menu/components/menuFrame";
import MenuHeader from "@/modules/menu/components/menuHeader";
import MenuList from "@/modules/menu/components/menuList";
import SidePlants from "@/shared/components/sidePlants";

const Menu = () => (
  <Layout>
    <section
      data-theme="light"
      className="relative bg-background px-3 pt-24 pb-12 text-foreground md:px-7 md:pt-28 md:pb-20"
    >
      <SidePlants />
      <div className="relative mx-auto max-w-4xl px-6 pt-10 pb-14 md:px-14 md:pt-12 md:pb-16">
        <MenuFrame />
        <MenuHeader />
        <MenuList />
      </div>
    </section>
  </Layout>
);

export default Menu;
