import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import SectionHeader from '@/components/ui/SectionHeader';
import { projects } from '@/lib/data';

const filters = ['All', 'SaaS · Data', 'Fintech · Mobile', 'Open Source', 'AI · Productivity', 'E‑commerce', 'Hardware · IoT'];

type Props = { limit?: number };

export default function Projects({ limit }: Props) {
  const [active, setActive] = useState('All');
  const filtered = projects.filter((p) => (active === 'All' ? true : p.category === active));
  const list = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects worth showing."
            description="A curated selection of work from the past few years across SaaS, fintech, AI and open source."
          />
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={clsx(
                  'px-3 py-1.5 rounded-full text-xs transition',
                  active === f
                    ? 'bg-white text-ink'
                    : 'glass text-slate-300 hover:text-white hover:bg-white/10'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <article
              key={p.id}
              className={clsx(
                'group relative rounded-3xl overflow-hidden glass hover:-translate-y-1 transition-all duration-300',
                i === 0 && !limit ? 'md:col-span-2 md:row-span-2' : ''
              )}
            >
              <div className={clsx('relative h-56 bg-gradient-to-br overflow-hidden', p.gradient)}>
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-black/30 text-[10px] uppercase tracking-[0.2em] text-white">{p.category}</span>
                  <span className="text-xs text-white/80">{p.year}</span>
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-white group-hover:text-ink transition">
                  <ArrowUpRight className="w-4 h-4 text-white group-hover:text-ink" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-white font-semibold text-lg group-hover:text-sky-300 transition">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-md bg-white/5 text-[11px] text-slate-300 border border-white/5">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
