import Layout from "@/layout/base";
import RollText from "@/shared/components/ui/rollText";
import { SectionLabel } from "@/shared/components/sectionLabel";
import SidePlants from "@/shared/components/sidePlants";

type Props = {
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
};

const LegalPage = ({ title, intro, sections }: Props) => (
  <Layout>
    <article
      data-theme="light"
      className="relative bg-background px-5 pt-32 pb-28 font-BrumeGrotesk-Medium text-foreground md:px-7 md:pt-44 md:pb-40 xl:min-h-[max(66rem,62vw)]"
    >
      <SidePlants />
      <div className="mx-auto max-w-4xl md:px-14">
        <h1 className="font-BrumeGrotesk-Medium text-[clamp(1.75rem,9vw,4rem)] leading-[0.99] font-normal tracking-[-0.04em] md:text-[clamp(3rem,6.5vw,7rem)] md:uppercase">
          {title}
        </h1>
        <p className="mt-8 max-w-[24em] text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.2] tracking-[-0.03em] md:mt-12">
          {intro}
        </p>

        <div className="mt-14 md:mt-20">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-border py-6 md:grid md:grid-cols-[11rem_1fr] md:gap-8"
            >
              <SectionLabel animated={false}>{section.title}</SectionLabel>
              <p className="mt-3 text-base tracking-[-0.01em] md:mt-0">{section.text}</p>
            </section>
          ))}
        </div>
        <a href="/#top" className="btn group mt-8 text-sm uppercase">
          <RollText>Back to home</RollText>
        </a>
      </div>
    </article>
  </Layout>
);

export default LegalPage;
