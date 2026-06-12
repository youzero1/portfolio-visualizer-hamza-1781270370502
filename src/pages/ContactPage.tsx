import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

type FormState = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

const initial: FormState = {
  name: '',
  email: '',
  company: '',
  budget: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [sent, setSent] = useState(false);

  const update = (k: keyof FormState) => (e: any) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: any) => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem('contact-messages') || '[]');
    saved.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem('contact-messages', JSON.stringify(saved));
    setSent(true);
    setForm(initial);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Start a conversation."
          description="Tell me about your project, team or idea. I read everything personally and respond within 24 hours on weekdays."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'hello@alexanderreed.dev' },
              { icon: Phone, label: 'Phone', value: '+49 30 1234 5678' },
              { icon: MapPin, label: 'Based in', value: 'Berlin, Germany' },
            ].map((c) => (
              <div key={c.label} className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500/30 to-indigo-500/30 border border-white/10 flex items-center justify-center">
                  <c.icon className="w-5 h-5 text-sky-300" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{c.label}</div>
                  <div className="text-white font-medium">{c.value}</div>
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-6">
              <div className="text-white font-medium mb-3">Office hours</div>
              <div className="space-y-2 text-sm">
                {[
                  ['Mon — Thu', '09:00 — 18:00 CET'],
                  ['Fri', '09:00 — 14:00 CET'],
                  ['Sat — Sun', 'Closed'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-slate-300">
                    <span>{k}</span>
                    <span className="text-slate-400">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="lg:col-span-7 glass rounded-3xl p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Your name" value={form.name} onChange={update('name')} placeholder="Jane Doe" required />
              <Field label="Email" type="email" value={form.email} onChange={update('email')} placeholder="jane@company.com" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Company" value={form.company} onChange={update('company')} placeholder="Acme Inc." />
              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Budget</label>
                <select
                  value={form.budget}
                  onChange={update('budget')}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="" className="bg-ink">Select a range</option>
                  <option className="bg-ink">&lt; $10k</option>
                  <option className="bg-ink">$10k — $30k</option>
                  <option className="bg-ink">$30k — $80k</option>
                  <option className="bg-ink">$80k+</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Project details</label>
              <textarea
                value={form.message}
                onChange={update('message')}
                rows={6}
                required
                placeholder="Tell me about your goals, timeline and what success looks like."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none resize-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-500 max-w-xs">
                By submitting, you agree to a friendly reply. No spam, ever.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-ink font-medium hover:bg-slate-100 transition"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Sent
                  </>
                ) : (
                  <>
                    Send message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (e: any) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
};

function Field({ label, value, onChange, placeholder, type = 'text', required }: FieldProps) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
      />
    </div>
  );
}
