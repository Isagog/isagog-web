import { TechnicalInsights } from "@/app/_components/custom/technical-insights";
import { getScopedI18n } from "@/packages/locales/server";

/** Closes the deep dives with the site's two technical resources: the ontology minisite and the sizing tool. */
export const FurtherReading = async () => {
  const t = await getScopedI18n("platform.deepDive.further");

  return (
    <section className="bg-page px-6 py-20">
      <div className="mx-auto max-w-[1224px]">
        <span className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
          {t("label")}
        </span>
        <h2 className="mt-4 mb-9 max-w-[800px] font-serif text-[clamp(24px,2.6vw,31px)] leading-[1.2] text-forest">
          {t("title")}
        </h2>
        <TechnicalInsights layout="grid" />
      </div>
    </section>
  );
};
