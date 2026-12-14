import { LocaleLink } from "@/app/_components/custom/locale-link";
import { ontologySiteUrl } from "@/lib/ontology-site";
import { getCurrentLocale, getScopedI18n } from "@/packages/locales/server";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

const LINK_CLASS = "group flex items-baseline gap-2 font-serif text-[19px] text-forest";

const Entry = ({ n, label, external }: { n: number; label: string; external?: boolean }): ReactNode => (
  <>
    <span className="font-sans text-[12px] tracking-[0.1em] text-num">
      {String(n).padStart(2, "0")}
    </span>
    <span className="underline decoration-forest/25 decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-forest">
      {label}
    </span>
    {external && <ArrowUpRight className="h-3.5 w-3.5 self-center" aria-hidden />}
  </>
);

/**
 * Index of the deep dives: the three sections that follow on this page, then
 * the two technical resources that close it (the ontology minisite, on
 * another origin, and the sizing tool, a page on this site).
 */
export const DeepDiveNav = async () => {
  const t = await getScopedI18n("platform.deepDive.nav");
  const tech = await getScopedI18n("blog.technical");
  const locale = await getCurrentLocale();

  const sections = [
    { anchor: "costruzione", label: t("costruzione") },
    { anchor: "interrogazione", label: t("interrogazione") },
    { anchor: "agenti", label: t("agenti") },
  ];

  return (
    <nav aria-label={t("label")} className="bg-tecnologia px-6 pt-14">
      <div className="mx-auto flex max-w-[1224px] flex-col gap-4 border-b border-divider pb-6">
        <span className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
          {t("label")}
        </span>
        <ol className="flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap">
          {sections.map(({ anchor, label }, i) => (
            <li key={anchor}>
              <a href={`#${anchor}`} className={LINK_CLASS}>
                <Entry n={i + 1} label={label} />
              </a>
            </li>
          ))}
          <li>
            <a href={ontologySiteUrl(locale)} className={LINK_CLASS}>
              <Entry n={4} label={tech("ontology.title")} external />
            </a>
          </li>
          <li>
            <LocaleLink href="/blog/on-prem-llm-sizing" className={LINK_CLASS}>
              <Entry n={5} label={tech("llmSizing.title")} />
            </LocaleLink>
          </li>
        </ol>
      </div>
    </nav>
  );
};
