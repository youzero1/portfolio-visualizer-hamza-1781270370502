type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeader({ eyebrow, title, description, align = 'left' }: Props) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs uppercase tracking-[0.2em] text-sky-300">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}
