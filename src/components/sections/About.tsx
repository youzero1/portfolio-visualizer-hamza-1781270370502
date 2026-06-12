import SectionHeader from '@/components/ui/SectionHeader';
import { Brain, Code2, Rocket, Users } from 'lucide-react';

const pillars = [
  {
    icon: Code2,
    title: 'Engineering depth',
    body: 'From low-level performance work to system architecture for products serving millions.',
  },
  {
    icon: Brain,
    title: 'Product instinct',
    body: 'Comfortable owning fuzzy problems end-to-end — discovery, design, ship, measure.',
  },
  {
    icon: Rocket,
    title: 'Bias to ship',
    body: 'Small batches, fast feedback. I would rather ship five things this month than plan ten.',
  },
  {
    icon: Users,
    title: 'Team multiplier',
    body: 'Mentor, reviewer, glue. I make the engineers around me ship better, faster.',
  },
];

export default function About() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About"
              title="A product engineer who sweats the details."
              description="I have spent the last eight years at the boundary of design and engineering, shipping interfaces that people actually enjoy using. I am happiest deep inside a thorny problem with a small team that cares."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {['Generalist', 'Detail-oriented', 'Remote-first', 'Async friendly'].map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-full glass text-xs text-slate-300">{t}</span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div key={p.title} className="glass rounded-2xl p-6 hover:bg-white/5 transition group">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500/30 to-indigo-500/30 border border-white/10 flex items-center justify-center group-hover:from-sky-400 group-hover:to-indigo-400 transition">
                  <p.icon className="w-5 h-5 text-sky-300 group-hover:text-white transition" />
                </div>
                <div className="mt-4 text-white font-medium">{p.title}</div>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
