import { CapabilityCard } from "@/app/_components/custom/capability-card";
import { ConceptText } from "@/app/_components/custom/concept-text";
import { SectionHeading } from "@/app/_components/custom/section-heading";
import { getCurrentLocale, getScopedI18n } from "@/packages/locales/server";
import { Database, FileSpreadsheet, FileText } from "lucide-react";

export const Costruzione = async () => {
  const t = await getScopedI18n("platform.deepDive.costruzione");
  const locale = await getCurrentLocale();

  const frames = [
    { title: t("frame1.title"), body: t("frame1.body") },
    { title: t("frame2.title"), body: t("frame2.body") },
    { title: t("frame3.title"), body: t("frame3.body") },
    { title: t("frame4.title"), body: t("frame4.body") },
  ];

  return (
    <section id="costruzione" className="scroll-anchor bg-tecnologia px-6 pt-14 pb-20">
      <div className="mx-auto max-w-[1224px]">
        <SectionHeading
          as="h2"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("titleLine1")}
              <br />
              <em className="not-italic text-sage">{t("titleEm")}</em>
            </>
          }
          lead={t("lead")}
        />

        <div className="mt-10 grid gap-x-10 text-[16.5px] leading-[1.6] text-prose-muted md:grid-cols-2">
          <p className="mb-5">
            <ConceptText text={t("p1")} locale={locale} />
          </p>
          <p className="mb-5">{t("p2")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <CapabilityCard
            number="A"
            icon={<Database size={24} strokeWidth={2} />}
            title={t("src1.title")}
            body={t("src1.body")}
            result={t("src1.result")}
          />
          <CapabilityCard
            number="B"
            icon={<FileSpreadsheet size={24} strokeWidth={2} />}
            title={t("src2.title")}
            body={t("src2.body")}
            result={t("src2.result")}
          />
          <CapabilityCard
            number="C"
            icon={<FileText size={24} strokeWidth={2} />}
            title={t("src3.title")}
            body={t("src3.body")}
            result={t("src3.result")}
          />
        </div>

        <div className="mt-14 border-t border-divider pt-7">
          <span className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
            {t("framesLabel")}
          </span>
          <h3 className="mt-4 max-w-[800px] font-serif text-[clamp(24px,2.6vw,31px)] leading-[1.2] text-forest">
            {t("framesTitle")}
          </h3>
          <div className="mt-7 grid gap-x-10 text-[16.5px] leading-[1.6] text-prose-muted md:grid-cols-2">
            <p className="mb-5">{t("framesP1")}</p>
            <p className="mb-5">{t("framesP2")}</p>
          </div>
          <div className="mt-4 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {frames.map((frame) => (
              <div key={frame.title}>
                <h4 className="mb-2 font-serif text-[18px] text-forest">{frame.title}</h4>
                <p className="text-[14.5px] leading-[1.5] text-prose-muted">{frame.body}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-12 max-w-[800px] font-serif text-[19px] italic leading-[1.5] text-forest">
          {t("closing")}
        </p>
      </div>
    </section>
  );
};
