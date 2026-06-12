import { clients } from '@/lib/data';

export default function Marquee() {
  const list = [...clients, ...clients];
  return (
    <section className="relative py-10 border-y border-white/5 bg-black/20 overflow-hidden">
      <div className="text-center text-xs uppercase tracking-[0.3em] text-slate-500 mb-6">
        Trusted by teams at
      </div>
      <div className="relative">
        <div className="flex gap-16 whitespace-nowrap animate-marquee">
          {list.map((c, i) => (
            <div key={i} className="text-2xl sm:text-3xl font-semibold text-slate-500 hover:text-white transition-colors">
              {c}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#05070d] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#05070d] to-transparent" />
      </div>
    </section>
  );
}
