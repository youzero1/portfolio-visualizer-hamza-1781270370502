import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-0 bg-radial-glow" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-slate-300">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                <span className="relative rounded-full w-2 h-2 bg-emerald-400" />
              </span>
              Open to new opportunities — Q3 2024
            </div>

            <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-semibold text-white leading-[1.05] tracking-tight">
              Building <span className="text-shimmer">software</span><br />
              that feels <span className="italic font-light text-slate-300">effortless</span>.
            </h1>

            <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
              I'm <span className="text-white font-medium">Alexander Reed</span> — a senior product engineer designing and shipping ambitious web products at the intersection of performance, design and machine learning.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-ink font-medium hover:bg-slate-100 transition shadow-xl shadow-sky-500/10"
              >
                View selected work <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white hover:bg-white/10 transition"
              >
                <Download className="w-4 h-4" /> Download CV
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { k: '8+', v: 'Years building' },
                { k: '60+', v: 'Products shipped' },
                { k: '14', v: 'Countries served' },
              ].map((s) => (
                <div key={s.v}>
                  <div className="text-2xl sm:text-3xl font-semibold text-white">{s.k}</div>
                  <div className="text-xs text-slate-500 mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-sky-500/30 via-indigo-500/20 to-fuchsia-500/30 blur-2xl" />
              <div className="relative rounded-[2rem] overflow-hidden glass p-2 animate-float">
                <div className="relative rounded-[1.5rem] overflow-hidden bg-gradient-to-b from-slate-800 to-slate-950">
                  <img
                    src="/images/Smiling-Man-in-Suit.png"
                    alt="Alexander Reed"
                    className="w-full h-[520px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-white">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" /> Berlin · GMT+1
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs text-white">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Top 1%
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-sky-300 uppercase tracking-[0.25em]">Currently</div>
                      <div className="text-white font-medium mt-1">Senior Engineer @ Stripe</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs text-white">8y</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 max-w-[220px] shadow-xl shadow-black/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-ink font-bold">★</div>
                  <div>
                    <div className="text-white text-sm font-medium">4.9 / 5.0</div>
                    <div className="text-xs text-slate-400">from 38 clients</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl shadow-black/40">
                <div className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                </div>
                <div className="text-xs">
                  <div className="text-white font-medium">Available</div>
                  <div className="text-slate-400">2 slots open</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
