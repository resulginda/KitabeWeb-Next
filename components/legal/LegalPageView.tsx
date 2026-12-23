import Link from 'next/link';
import type { Locale } from '@/lib/places';
import { LOCALES } from '@/lib/places';
import { SiteFooter } from '@/components/SiteFooter';
import { ContactFormClient } from '@/components/legal/ContactFormClient';
import { ContactEmail } from '@/components/ContactEmail';
import {
  LEGAL_DOC_LABELS,
  LEGAL_DOCS,
  legalPath,
  type LegalDoc,
  type LegalPageContent,
} from '@/lib/legal/types';

const LINK_PATTERN = /(https?:\/\/[^\s,;)]+|info@kitabe\.org)/g;

function Linkified({ text }: { text: string }) {
  return (
    <>
      {text.split(LINK_PATTERN).map((part, i) =>
        part === 'info@kitabe.org' ? (
          <ContactEmail key={i} />
        ) : i % 2 === 1 ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer">
            {part.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          part
        )
      )}
    </>
  );
}

export function LegalPageView({
  locale,
  doc,
  content,
}: {
  locale: Locale;
  doc: LegalDoc;
  content: LegalPageContent;
}) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <div className="legal-page-shell" dir={dir}>
      <nav className="legal-subnav" aria-label="Legal navigation">
        <nav className="legal-lang-switch" aria-label="Language">
          {LOCALES.map((loc) => (
            <Link
              key={loc}
              href={legalPath(loc, doc)}
              className={loc === locale ? 'is-active' : undefined}
              hrefLang={loc}
            >
              {loc.toUpperCase()}
            </Link>
          ))}
        </nav>
        <nav className="legal-doc-nav" aria-label="Legal documents">
          {LEGAL_DOCS.map((d) => (
            <Link
              key={d}
              href={legalPath(locale, d)}
              className={d === doc ? 'is-active' : undefined}
            >
              {LEGAL_DOC_LABELS[locale][d]}
            </Link>
          ))}
        </nav>
      </nav>

      <main className="legal-page-main">
        <h1>{content.title}</h1>
        {content.sections.map((section) => (
          <section key={section.title || 'intro'} className="legal-section">
            {section.title ? <h2>{section.title}</h2> : null}
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)}>
                <Linkified text={p} />
              </p>
            ))}
            {section.list ? (
              <ul>
                {section.list.map((item) => (
                  <li key={item.slice(0, 40)}>
                    <Linkified text={item} />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {doc === 'contact' ? <ContactFormClient locale={locale} /> : null}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
