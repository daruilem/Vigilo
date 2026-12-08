import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Label, Section, SectionNumber } from "@/components/Section";
import { getMessages, isLocale } from "@/i18n";
import { sectionNumber } from "@/lib/report";

const SOURCE_URL = process.env.NEXT_PUBLIC_VIGILO_SOURCE_URL ?? "https://github.com/";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: getMessages(lang).meta.privacyTitle } : {};
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getMessages(lang).privacy;
  return (
    <article aria-labelledby="privacy-title">
      <Section first rail={<Label>{t.rail}</Label>}>
        <h1
          id="privacy-title"
          className="font-serif text-[32px] leading-10 font-semibold md:text-[40px] md:leading-[48px]"
        >
          {t.title}
        </h1>
        <p className="mt-3 max-w-[640px]">{t.intro}</p>
      </Section>

      <Section
        labelledBy="privacy-responsible"
        rail={
          <>
            <SectionNumber value={sectionNumber(0)} />
            <Label>{t.responsible.label}</Label>
          </>
        }
      >
        <div className="max-w-[760px]">
          <h2
            id="privacy-responsible"
            className="font-serif text-2xl leading-8 font-semibold md:text-[28px] md:leading-9"
          >
            {t.responsible.title}
          </h2>
          <p className="mt-3 border-t border-ink pt-3">
            {t.responsible.text}{" "}
            <a href={SOURCE_URL}>
              {t.responsible.contact}
            </a>
          </p>
        </div>
      </Section>

      {t.sections.map((section, index) => {
        const headingId = `privacy-${index}`;
        return (
          <Section
            key={section.label}
            labelledBy={headingId}
            rail={
              <>
                <SectionNumber value={sectionNumber(index + 1)} />
                <Label>{section.label}</Label>
              </>
            }
          >
            <div className="max-w-[760px]">
              <h2 id={headingId} className="font-serif text-2xl leading-8 font-semibold md:text-[28px] md:leading-9">
                {section.title}
              </h2>
              <ul className="mt-3 border-t border-ink">
                {section.items.map((item) => (
                  <li key={item} className="border-b border-rule py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}
    </article>
  );
}
