import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Let's build something <span className="text-shimmer">remarkable</span>.
            </div>
            <p className="mt-4 text-slate-400 max-w-md">
              Available for senior engineering roles, advisory and selected freelance engagements starting Q3 2024.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-ink font-medium hover:bg-slate-100 transition"
            >
              Start a conversation <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-4">Navigate</div>
            <ul className="space-y-2 text-slate-300">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-4">Elsewhere</div>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Mail, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg glass text-slate-300 hover:text-white hover:bg-white/10 transition"
                >
                  <s.icon className="w-4 h-4" /> {s.label}
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-500">
              Based in Berlin · Working globally
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} Alexander Reed. Crafted with care.</div>
          <div className="flex items-center gap-4">
            <span>v3.2.0</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
