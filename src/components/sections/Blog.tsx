import { ArrowUpRight, Clock } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { posts } from '@/lib/data';

export default function Blog() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Writing"
          title="Notes from the workshop."
          description="Occasional essays on engineering, product and the in-between."
        />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <a
              key={p.id}
              href="#"
              className="group glass rounded-2xl p-6 hover:bg-white/5 transition flex flex-col"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="px-2 py-1 rounded-md bg-white/5 text-slate-300">{p.tag}</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {p.readTime}</span>
              </div>
              <h3 className="mt-4 text-white font-semibold text-lg leading-snug group-hover:text-sky-300 transition">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <span className="text-slate-500">{p.date}</span>
                <span className="inline-flex items-center gap-1 text-sky-300 group-hover:gap-2 transition-all">
                  Read <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
