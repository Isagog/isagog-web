import { CapabilityCard } from "@/app/_components/custom/capability-card";
import { SectionHeading } from "@/app/_components/custom/section-heading";
import { getScopedI18n } from "@/packages/locales/server";
import { Plug, Route, Search, Zap } from "lucide-react";

export const Interrogazione = async () => {
  const t = await getScopedI18n("platform.deepDive.interrogazione");

  return (
    <section id="interrogazione" className="scroll-anchor bg-page px-6 py-20">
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
          <p className="mb-5">{t("p1")}</p>
          <p className="mb-5">{t("p2")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <CapabilityCard
            number="01"
            icon={<Search size={24} strokeWidth={2} />}
            title={t("q1.title")}
            body={t("q1.body")}
            result={t("q1.result")}
          />
          <CapabilityCard
            number="02"
            icon={<Route size={24} strokeWidth={2} />}
            title={t("q2.title")}
            body={t("q2.body")}
            result={t("q2.result")}
          />
          <CapabilityCard
            number="03"
            icon={<Zap size={24} strokeWidth={2} />}
            title={t("q3.title")}
            body={t("q3.body")}
            result={t("q3.result")}
          />
        </div>

        <aside className="mt-9 flex flex-col gap-5 rounded-[5px] border border-dashed border-divider p-7 md:flex-row md:items-start md:gap-8">
          <span className="shrink-0 text-terracotta">
            <Plug size={28} strokeWidth={1.75} />
          </span>
          <div>
            <span className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-terracotta">
              {t("mcpLabel")}
            </span>
            <h3 className="mt-3 font-serif text-[24px] text-forest">{t("mcpTitle")}</h3>
            <p className="mt-3 max-w-[860px] text-[16px] leading-[1.55] text-prose-muted">
              {t("mcpBody")}
            </p>
          </div>
        </aside>

        <p className="mt-12 max-w-[800px] font-serif text-[19px] italic leading-[1.5] text-forest">
          {t("closing")}
        </p>
      </div>
    </section>
  );
};
