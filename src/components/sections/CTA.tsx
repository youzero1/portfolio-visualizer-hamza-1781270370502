import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative rounded-3xl overflow-hidden p-10 sm:p-16 bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-fuchsia-500/20 border border-white/10">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-sky-300">Have a project?</div>
              <h3 className="mt-3 text-3xl sm:text-4xl font-semibold text-white max-w-xl leading-tight">
                I'm taking on two new engagements this quarter.
              </h3>
              <p className="mt-3 text-slate-300 max-w-lg">
                Tell me about it — fast async reply, no sales calls, real feedback within 24 hours.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-ink font-medium hover:bg-slate-100 transition self-start md:self-auto"
            >
              Get in touch <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
