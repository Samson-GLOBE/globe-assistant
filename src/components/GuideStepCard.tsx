import Link from 'next/link';
import { AlertTriangle, Check, Clock, ExternalLink, Landmark, Scale, Users } from 'lucide-react';
import type { GuideStep, Rule } from '@/types';

const H = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-sm font-semibold mb-2" style={{ fontFamily: 'Inter,sans-serif', color: 'var(--text-dark)' }}>{children}</h3>
);

export default function GuideStepCard({ step, number, rules }: { step: GuideStep; number: number; rules: Rule[] }) {
  return (
    <li id={step.id} className="relative pl-12 sm:pl-16 scroll-mt-24 guide-step">
      <span aria-hidden="true"
        className="absolute left-0 top-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
        style={{ background: 'var(--teal-deep)' }}>
        {number}
      </span>

      <article className="rounded-2xl p-5 sm:p-6 space-y-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
        <header>
          <p className="flex items-start gap-1.5 text-sm font-semibold mb-1" style={{ color: 'var(--teal-deep)' }}>
            <Clock size={14} className="shrink-0 mt-[3px]" aria-hidden="true" />{step.when}
          </p>
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'Poppins,sans-serif', color: 'var(--text-dark)' }}>{step.title}</h2>
          <p className="leading-relaxed [overflow-wrap:anywhere]">{step.summary}</p>
        </header>

        {step.warning && (
          <div className="flex gap-3 p-4 rounded-xl text-sm leading-relaxed" style={{ background: '#FFF7ED', border: '1px solid #FED7AA', color: '#7C2D12' }}>
            <AlertTriangle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
            <p>{step.warning}</p>
          </div>
        )}

        {step.bring.length > 0 && (
          <div>
            <H>What you need</H>
            <ul className="space-y-1.5 text-sm">
              {step.bring.map(b => (
                <li key={b} className="flex gap-2">
                  <Check size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--teal-deep)' }} aria-hidden="true" />{b}
                </li>
              ))}
            </ul>
          </div>
        )}

        {step.how.length > 0 && (
          <div>
            <H>What to do</H>
            <ul className="space-y-1.5 text-sm list-disc pl-5">
              {step.how.map(h => <li key={h}>{h}</li>)}
            </ul>
          </div>
        )}

        {step.fares && (
          <div>
            <H>Prices</H>
            <table className="w-full text-sm">
              <thead className="sr-only"><tr><th>Pass</th><th>Who</th><th>Price</th></tr></thead>
              <tbody>
                {step.fares.map(f => (
                  <tr key={f.name} style={{ borderTop: '1px solid var(--border)' }}>
                    <td className="py-2 pr-3">
                      <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{f.name}</span>
                      <span className="block text-xs" style={{ color: 'var(--text-muted)' }}>{f.who}</span>
                    </td>
                    <td className="py-2 text-right font-semibold whitespace-nowrap" style={{ color: 'var(--text-dark)' }}>{f.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {step.faresNote && <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.faresNote}</p>}
          </div>
        )}

        {step.tips.length > 0 && (
          <div className="p-4 rounded-xl" style={{ background: '#F3F1FC', border: '1px solid #DDD6F7' }}>
            <p className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: '#4C3A9E' }}>
              <Users size={16} aria-hidden="true" />From cohort 2 students
            </p>
            <ul className="space-y-2 text-sm leading-relaxed" style={{ color: '#3B3363' }}>
              {step.tips.map(t => <li key={t}>{t}</li>)}
            </ul>
          </div>
        )}

        {(step.links.length > 0 || rules.length > 0) && (
          <div className="pt-4 space-y-2 text-sm" style={{ borderTop: '1px solid var(--border)' }}>
            {step.links.map(l => (
              <div key={l.url + l.label}>
                <a href={l.url} target={l.url.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 font-medium underline-offset-2 hover:underline" style={{ color: 'var(--teal-deep)' }}>
                  {l.official
                    ? <Landmark size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
                    : <ExternalLink size={16} className="shrink-0 mt-0.5" aria-hidden="true" />}
                  <span>{l.label}{!l.official && <span className="ml-2 px-1.5 py-0.5 rounded text-xs" style={{ background: '#FFF7ED', color: '#9A3412' }}>Not official</span>}</span>
                </a>
                {l.note && <p className="pl-6 text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{l.note}</p>}
              </div>
            ))}
            {rules.map(r => (
              <div key={r.id}>
                <Link href={`/rules#${r.id}`} className="inline-flex items-start gap-2 font-medium underline-offset-2 hover:underline" style={{ color: 'var(--teal-deep)' }}>
                  <Scale size={16} className="shrink-0 mt-0.5" aria-hidden="true" /><span>The law: {r.question}</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}
