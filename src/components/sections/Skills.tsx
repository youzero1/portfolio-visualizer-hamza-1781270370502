import SectionHeader from '@/components/ui/SectionHeader';
import { skills } from '@/lib/data';

export default function Skills() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Toolbox"
          title="Skills, calibrated honestly."
          description="Not a buzzword cloud — a reflection of where I have spent real time shipping and operating systems in production."
        />

        <div className="mt-14 grid md:grid-cols-2 gap-x-12 gap-y-6">
          {skills.map((s) => (
            <div key={s.name}>
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-white font-medium">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.category}</div>
                </div>
                <div className="text-sm text-slate-400">{s.level}%</div>
              </div>
              <div className="mt-3 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
