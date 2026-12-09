import React, { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { submitNetlifyForm } from '../lib/submitForm';

export const GUIDES = [
  {
    key: 'value-guide',
    label: 'THE 2027 HOME VALUE GUIDE',
    title: 'Design That Pays',
    blurb: 'Ten design moves that raise what your home is worth, with the numbers behind each one and three things to do, plus a one-page project planner. 17 pages.',
    cover: '/guide-cover-design-that-pays.jpg',
    file: '/studio-visionary-design-that-pays-2027.pdf',
  },
  {
    key: 'trends-guide',
    label: 'THE TREND REPORT',
    title: '2027 Design Trends',
    blurb: 'The colors of the year, what is fading and rising, and ten trends in color, style, materials and rooms, each with a palette, plus a room-by-room cheat sheet. 18 pages.',
    cover: '/guide-cover-2027-design-trends.jpg',
    file: '/studio-visionary-2027-design-trends.pdf',
  },
];

type Guide = (typeof GUIDES)[number];

// One card per guide, each with its own name + email sign-up. Submissions go to the same "lead"
// form the quiz uses, tagged with which guide was requested (source), so they show in Studio.
function GuideCard({ guide }: { guide: Guide }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const f = formRef.current;
    // Read from the DOM so browser autofill is picked up even without onChange.
    const get = (n: string) => ((f?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
    const name = get('name');
    const email = get('email');
    if (name.length < 2) { setError('Please enter your name.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Please enter a valid email address.'); return; }
    setError('');
    setSending(true);
    await submitNetlifyForm({
      'form-name': 'lead',
      name,
      email,
      phone: '',
      project_type: 'Guide download',
      budget: '',
      timeline: '',
      description: `Requested the free guide: ${guide.title}.`,
      source: guide.key,
      page: typeof window !== 'undefined' ? window.location.pathname + window.location.search : '',
    });
    setSending(false);
    setDone(true);
    // Always hand over the guide, even if the submission fell back to a retry.
    try { window.open(guide.file, '_blank', 'noopener'); } catch {}
  };

  return (
    <div className="bg-black/20 border border-white/10 rounded-[1.5rem] p-5 md:p-6 flex flex-col sm:flex-row gap-5 md:gap-6">
      <img
        src={guide.cover}
        alt={`${guide.title} guide cover`}
        loading="lazy"
        className="w-28 sm:w-36 md:w-40 shrink-0 self-start aspect-[17/22] object-cover rounded-lg border border-white/10 shadow-2xl"
      />
      <div className="flex flex-col flex-1 min-w-0">
        <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/50 mb-2">{guide.label}</div>
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight leading-[1.1] mb-3">{guide.title}</h3>
        <p className="text-sm font-light text-white/70 leading-relaxed mb-5">{guide.blurb}</p>
        {done ? (
          <div className="mt-auto">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0" />
              <p className="text-sm font-medium">Your guide is ready.</p>
            </div>
            <a
              href={guide.file}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-[#0f2c59] px-5 py-3 rounded-full hover:bg-white/90 transition-colors"
            >
              DOWNLOAD THE PDF
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-auto flex flex-col gap-2.5">
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              aria-label={`Your name, for ${guide.title}`}
              className="w-full bg-black/20 border border-white/15 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
            />
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              aria-label={`Email address, for ${guide.title}`}
              className="w-full bg-black/20 border border-white/15 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
            />
            {error && <p className="text-xs text-red-200 px-2">{error}</p>}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-[#0f2c59] px-5 py-3.5 rounded-full hover:bg-white/90 transition-colors"
            >
              {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <>SEND ME THIS GUIDE <ArrowUpRight className="w-4 h-4" /></>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function TrendsGuide() {
  return (
    <section
      id="guide"
      className="mt-8 col-span-2 md:col-span-12 bg-[#0f2c59] text-white rounded-[2rem] border border-[#1a3a6e] p-6 md:p-12 shadow-[0_0_40px_rgba(15,44,89,0.3)]"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="px-3 py-1.5 rounded-full bg-black/20 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/70 inline-block mb-5">
            FREE GUIDES
          </div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.1]">Two free guides from the studio</h2>
        </div>
        <p className="text-sm font-light text-white/60 leading-relaxed max-w-sm">
          Pick the one you need, or both. Each is a free PDF, sent the moment you sign up.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {GUIDES.map((g) => <GuideCard key={g.key} guide={g} />)}
      </div>
      <p className="text-[10px] text-white/40 mt-5 leading-relaxed">
        We use your email to send the guide and occasional studio updates. See our <a href="/privacy-policy" className="underline hover:text-white/70">privacy policy</a>.
      </p>
    </section>
  );
}
