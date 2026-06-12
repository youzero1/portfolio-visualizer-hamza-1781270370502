import SectionHeader from '@/components/ui/SectionHeader';
import { experiences } from '@/lib/data';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Experience"
          title="A career built one ship at a time."
        />

        <div className="mt-14 relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400/40 via-white/10 to-transparent" />
          <div className="space-y-12">
            {experiences.map((e, i) => (
              <div key={e.company} className="relative grid sm:grid-cols-2 gap-6 sm:gap-12">
                <div className={i % 2 === 0 ? 'sm:text-right sm:pr-12' : 'sm:order-2 sm:pl-12'}>
                  <div className="inline-flex items-center gap-2 text-xs text-sky-300 uppercase tracking-[0.2em]">
                    <Briefcase className="w-3.5 h-3.5" /> {e.period}
                  </div>
                  <h3 className="mt-2 text-2xl text-white font-semibold">{e.role}</h3>
                  <div className="text-slate-400">{e.company} · {e.location}</div>
                </div>
                <div className={i % 2 === 0 ? 'sm:pl-12' : 'sm:order-1 sm:pr-12 sm:text-right'}>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="glass rounded-xl px-4 py-3">{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="absolute left-4 sm:left-1/2 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
