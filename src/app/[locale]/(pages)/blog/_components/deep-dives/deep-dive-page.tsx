import { LocaleLink as Link } from "@/app/_components/custom/locale-link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getScopedI18n, setStaticParamsLocale } from "@/packages/locales/server";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { Agenti } from "./agenti";
import { Costruzione } from "./costruzione";
import { Interrogazione } from "./interrogazione";

/**
 * The three platform deep dives: standalone pages under /blog, listed among
 * the Insights' technical deep dives, read in this order.
 */
const DEEP_DIVES = [
  { slug: "building-the-graph", card: "building", meta: "deepDiveBuilding", Section: Costruzione },
  { slug: "querying-the-graph", card: "querying", meta: "deepDiveQuerying", Section: Interrogazione },
  { slug: "agents", card: "agents", meta: "deepDiveAgents", Section: Agenti },
] as const satisfies readonly {
  slug: string;
  card: string;
  meta: string;
  Section: ComponentType;
}[];

export type DeepDiveSlug = (typeof DEEP_DIVES)[number]["slug"];
export type DeepDiveCard = (typeof DEEP_DIVES)[number]["card"];

export const DEEP_DIVE_LINKS = DEEP_DIVES.map(({ slug, card }) => ({ href: `/blog/${slug}`, card }));

const find = (slug: DeepDiveSlug) => {
  const index = DEEP_DIVES.findIndex((d) => d.slug === slug);
  return { entry: DEEP_DIVES[index]!, next: DEEP_DIVES[index + 1] };
};

type Params = { params: Promise<{ locale: string }> };

export const deepDiveMetadata =
  (slug: DeepDiveSlug) =>
  async ({ params }: Params): Promise<Metadata> => {
    const { locale } = await params;
    setStaticParamsLocale(locale);
    const t = await getScopedI18n("meta");
    const { meta } = find(slug).entry;
    return buildPageMetadata({
      locale,
      path: `/blog/${slug}`,
      title: t(`${meta}.title`),
      description: t(`${meta}.description`),
    });
  };

export const deepDivePage = (slug: DeepDiveSlug) => {
  const DeepDivePage = async ({ params }: Params) => {
    const { locale } = await params;
    setStaticParamsLocale(locale);
    const t = await getScopedI18n("blog");
    const { entry, next } = find(slug);
    const { Section } = entry;

    return (
      <main>
        <Section />
        <nav className="bg-page px-6 py-10">
          <div className="mx-auto flex max-w-[1224px] flex-col gap-4 text-[15px] font-semibold sm:flex-row sm:items-center sm:justify-between">
            <Link href="/blog" className="text-terracotta">
              ← {t("backToBlog")}
            </Link>
            {next && (
              <Link href={`/blog/${next.slug}`} className="text-forest hover:text-terracotta">
                {t("deepDive.next")}: {t(`technical.${next.card}.title`)} →
              </Link>
            )}
          </div>
        </nav>
      </main>
    );
  };
  return DeepDivePage;
};
