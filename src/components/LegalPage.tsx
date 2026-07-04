import { Newsletter } from './common/Newsletter';
import { useSEO } from '../lib/seo';

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageProps {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  seoTitle: string;
  seoDescription: string;
}

export default function LegalPage({ title, intro, updated, sections, seoTitle, seoDescription }: LegalPageProps) {
  useSEO({ title: seoTitle, description: seoDescription });

  return (
    <div>
      {/* Header */}
      <section className="bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-[11px] tracking-[0.4em] uppercase text-black/50 mb-3">OudGlobal</p>
          <h1 className="font-display text-4xl md:text-5xl font-normal uppercase">{title}</h1>
          <p className="text-sm text-muted mt-4 max-w-xl mx-auto leading-7">{intro}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-black/40 mt-5">Last updated: {updated}</p>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-10">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-display text-xl md:text-2xl font-normal uppercase mb-4">
                {i + 1}. {s.heading}
              </h2>
              <div className="space-y-3 text-sm text-muted leading-7">
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-black/10 mt-14 pt-6 text-sm text-muted">
          Questions? Email{' '}
          <a href="mailto:hello@oudglobal.com" className="text-black underline hover:text-[color:var(--gold)]">
            hello@oudglobal.com
          </a>{' '}
          or message us on WhatsApp at +92 300 123 4567.
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
