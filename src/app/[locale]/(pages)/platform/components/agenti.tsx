import { SectionHeading } from "@/app/_components/custom/section-heading";
import { getScopedI18n } from "@/packages/locales/server";
import { Bug, Gauge, SlidersHorizontal, BrainCircuit } from "lucide-react";

export const Agenti = async () => {
  const t = await getScopedI18n("platform.deepDive.agenti");

  const features = [
    { icon: SlidersHorizontal, title: t("a1.title"), body: t("a1.body") },
    { icon: Bug, title: t("a2.title"), body: t("a2.body") },
    { icon: Gauge, title: t("a3.title"), body: t("a3.body") },
    { icon: BrainCircuit, title: t("a4.title"), body: t("a4.body") },
  ];

  return (
    <section id="agenti" className="scroll-anchor bg-visione px-6 py-20">
      <div className="mx-auto max-w-[1224px]">
        <SectionHeading
          as="h2"
          tone="dark"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("titleLine1")}
              <br />
              <em className="not-italic text-em-dark">{t("titleEm")}</em>
            </>
          }
          lead={t("lead")}
        />

        <div className="mt-12 grid gap-x-10 text-[16.5px] leading-[1.6] text-cream-soft md:grid-cols-2">
          <p className="mb-5">{t("p1")}</p>
          <p className="mb-5">{t("p2")}</p>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-9 md:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <article key={title} className="border-t border-cream/15 pt-6">
              <span className="block text-em-dark">
                <Icon size={24} strokeWidth={2} />
              </span>
              <h3 className="mt-4 mb-3 font-serif text-[24px] text-cream">{title}</h3>
              <p className="text-[16px] leading-[1.55] text-cream-soft">{body}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-[800px] font-serif text-[19px] italic leading-[1.5] text-cream">
          {t("closing")}
        </p>
      </div>
    </section>
  );
};
