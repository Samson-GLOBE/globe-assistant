import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle, ChevronDown, ExternalLink } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { boeUrl, formatBoeDate, getBoeArticle } from '@/lib/boe';
import rulesData from '../../../data/rules.json';
import type { Rule } from '@/types';

const rules = rulesData as Rule[];

export const revalidate = 86400; // check the BOE once a day

export const metadata: Metadata = {
  title: 'Official rules for students in Spain | GLOBE Assistant',
  description: 'Plain-English summaries of the Spanish laws that matter to international students, next to the current official text from the BOE.',
};

export default async function RulesPage() {
  const articles = await Promise.all(rules.map(r => getBoeArticle(r.boeId, r.blockId)));

  return (
    <>
      <PageHero eyebrow="Official rules" title="What Spanish law says">
        <p className="text-white/80 leading-relaxed">
          Short summaries in plain English. Under each one is the current legal text, taken directly from the BOE, Spain’s official state gazette, and checked every day.
        </p>
      </PageHero>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="space-y-6">
          {rules.map((r, i) => {
            const art = articles[i];
            const changed = art !== null && art.published > r.reviewed;
            return (
              <article key={r.id} id={r.id} className="rounded-2xl p-5 sm:p-6 scroll-mt-24" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
                <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'Poppins,sans-serif' }}>{r.question}</h2>
                <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{r.article}, {r.law}</p>

                {changed && (
                  <div role="note" className="flex gap-3 p-4 mb-4 rounded-xl text-sm leading-relaxed" style={{ background: '#FFF7ED', border: '1px solid #FED7AA', color: '#7C2D12' }}>
                    <AlertTriangle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <p>This article changed on {formatBoeDate(art.published)}, after we wrote the summary below. Rely on the official text until we update it.</p>
                  </div>
                )}

                <ul className="space-y-2 list-disc pl-5 leading-relaxed">
                  {r.summary.map(s => <li key={s}>{s}</li>)}
                </ul>

                {art ? (
                  <details className="mt-5 rounded-xl rule-text" style={{ background: 'var(--page-bg)', border: '1px solid var(--border)' }}>
                    <summary className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold cursor-pointer" style={{ color: 'var(--text-dark)' }}>
                      Read the official text (Spanish)
                      <ChevronDown size={18} className="shrink-0 chevron" aria-hidden="true" />
                    </summary>
                    <div lang="es" className="px-4 pb-4 space-y-2 text-sm leading-relaxed max-h-96 overflow-y-auto" tabIndex={0} role="region" aria-label={`${r.article}, official text`}>
                      {art.paragraphs.map((p, n) => <p key={n}>{p}</p>)}
                    </div>
                  </details>
                ) : (
                  <p className="mt-5 text-sm" style={{ color: 'var(--text-muted)' }}>The official text could not be loaded just now. Open it on the BOE website instead.</p>
                )}

                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <a href={boeUrl(r.boeId, r.blockId)} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium underline-offset-2 hover:underline" style={{ color: 'var(--teal-deep)' }}>
                    Open on boe.es <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  {art && <span style={{ color: 'var(--text-muted)' }}>This version in force since {formatBoeDate(art.inForce)}</span>}
                </p>
              </article>
            );
          })}
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins,sans-serif' }}>Portugal</h2>
          <p className="leading-relaxed">
            Portugal’s immigration law is Law 23/2007. Article 91-A covers students who come from another EU country for part of their degree. Read it in the{' '}
            <a href="https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2007-67564445" target="_blank" rel="noopener noreferrer" className="font-medium underline" style={{ color: 'var(--teal-deep)' }}>official gazette (Diário da República)</a>
            , or follow our <Link href="/guides/portugal" className="font-medium underline" style={{ color: 'var(--teal-deep)' }}>Portugal guide</Link>.
          </p>
        </section>

        <p className="mt-10 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Legal text: Agencia Estatal Boletín Oficial del Estado (<a href="https://www.boe.es/datosabiertos/" target="_blank" rel="noopener noreferrer" className="underline">BOE open data</a>). The summaries are ours, are not legal advice, and are not endorsed by the BOE.
        </p>
      </div>
    </>
  );
}
