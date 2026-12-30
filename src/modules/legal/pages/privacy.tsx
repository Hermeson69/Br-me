import LegalPage from "@/modules/legal/components/legalPage";

const SECTIONS = [
  {
    title: "What we collect",
    text: "Nothing. This site has no forms, no accounts, no orders, no analytics and no advertising.",
  },
  {
    title: "Your browser",
    text: "One small note is kept in your browser while the tab is open, so the loading screen plays only once. It says nothing about you and disappears when you close the tab.",
  },
  {
    title: "Hosting",
    text: "The site is hosted on Cloudflare, which may process technical data, such as your IP address, to deliver and protect its pages.",
  },
];

const Privacy = () => (
  <LegalPage
    title="Privacy"
    intro="Brûme is a design project. There is no real café behind it, and no interest in your data."
    sections={SECTIONS}
  />
);

export default Privacy;
