import LegalPage from "@/modules/legal/components/legalPage";

const SECTIONS = [
  {
    title: "The café",
    text: "Brûme is fictional. The brand, its story and its rooms were imagined to explore design, type and motion on the web.",
  },
  {
    title: "The menu",
    text: "Dishes, drinks and prices are part of the design. Nothing here is for sale, and nothing here is an offer.",
  },
  {
    title: "Using the site",
    text: "Look around as much as you like. The site is shown as it is, may change at any time and comes with no guarantees.",
  },
];

const Terms = () => (
  <LegalPage
    title="Terms"
    intro="Brûme is a design project. You can enjoy the view, but you can't order the coffee."
    sections={SECTIONS}
  />
);

export default Terms;
