import type { ReactNode } from 'react';

export default function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="px-4 py-12 text-center" style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)' }}>
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold mb-3" style={{ color: 'var(--teal-primary)' }}>{eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins,sans-serif' }}>{title}</h1>
        {children}
      </div>
    </section>
  );
}
