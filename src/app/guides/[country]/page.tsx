import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, Landmark, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import GuideStepCard from '@/components/GuideStepCard';
import guidesData from '../../../../data/guides.json';
import rulesData from '../../../../data/rules.json';
import type { Guide, Rule } from '@/types';

const guides = guidesData as Guide[];
const rules = rulesData as Rule[];

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(g => ({ country: g.id }));

export function generateMetadata({ params }: { params: { country: string } }): Metadata {
  const g = guides.find(x => x.id === params.country);
  return g ? { title: `${g.title} | GLOBE Assistant`, description: g.intro } : {};
}

const VERDICT = {
  yes:   { background: '#DCFCE7', color: '#166534' },
  maybe: { background: '#FEF9C3', color: '#854D0E' },
  no:    { background: '#F3F4F6', color: '#4B5563' },
};

export default function GuidePage({ params }: { params: { country: string } }) {
  const guide = guides.find(g => g.id === params.country);
  if (!guide) notFound();
  const hasTips = guide.steps.some(s => s.tips.length > 0);

  return (
    <>
      <PageHero eyebrow="Step-by-step guide" title={guide.title}>
        <p className="text-white/80 leading-relaxed">{guide.intro}</p>
        <nav aria-label="Choose a country" className="flex flex-wrap justify-center gap-2 mt-6">
          {guides.map(g => (
            <Link key={g.id} href={`/guides/${g.id}`} aria-current={g.id === guide.id ? 'page' : undefined}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={g.id === guide.id
                ? { background: '#fff', color: 'var(--text-dark)' }
                : { background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}>
              {g.country}
            </Link>
          ))}
        </nav>
      </PageHero>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-8" style={{ color: 'var(--text-medium)' }}>
          <span className="inline-flex items-center gap-2"><Landmark size={16} style={{ color: 'var(--teal-deep)' }} aria-hidden="true" />Government or operator website</span>
          {hasTips && <span className="inline-flex items-center gap-2"><Users size={16} style={{ color: '#4C3A9E' }} aria-hidden="true" />Student experience, not a rule</span>}
          <span>Checked on {guide.checked}</span>
        </div>

        <ol className="space-y-6 guide-steps">
          {guide.steps.map((s, i) => (
            <GuideStepCard key={s.id} step={s} number={i + 1} rules={rules.filter(r => s.rules.includes(r.id))} />
          ))}
        </ol>

        {guide.platforms && (
          <section id="platforms" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Poppins,sans-serif' }}>{guide.platforms.title}</h2>
            <p className="mb-5 leading-relaxed">{guide.platforms.intro}</p>
            <ul className="rounded-2xl overflow-hidden" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              {guide.platforms.items.map((p, i) => (
                <li key={p.name} className="p-5" style={{ borderTop: i ? '1px solid var(--border)' : undefined }}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-1">
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold break-all underline-offset-2 hover:underline" style={{ color: 'var(--teal-deep)' }}>
                      {p.name}<ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                    </a>
                    <span className="px-2 py-0.5 rounded text-xs font-semibold" style={VERDICT[p.globe]}>{p.verdict}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{p.use}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          This guide is written by students and is not legal advice. Rules and prices change, so check the linked official page before you apply or pay.
          Found a mistake? <Link href="/contact" className="underline" style={{ color: 'var(--teal-deep)' }}>Tell us</Link>.
        </p>
      </div>
    </>
  );
}
