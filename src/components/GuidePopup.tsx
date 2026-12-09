import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { submitNetlifyForm } from '../lib/submitForm';
import { GUIDES } from './TrendsGuide';

// Shown once per browser session, `delayMs` after the homepage is visible. Never again once
// someone has signed up. Closes on the X, the backdrop, or Escape.
export function GuidePopup({ ready, blocked, delayMs = 2000 }: { ready: boolean; blocked?: boolean; delayMs?: number }) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!ready) return;
    try {
      if (sessionStorage.getItem('sv-guide-pop') || localStorage.getItem('sv-guide-got')) return;
    } catch { return; }
    const t = window.setTimeout(() => {
      try { sessionStorage.setItem('sv-guide-pop', '1'); } catch {}
      setOpen(true);
    }, delayMs);
    return () => window.clearTimeout(t);
  }, [ready, delayMs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open || blocked) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const f = formRef.current;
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
      description: 'Requested both free guides from the homepage pop-up.',
      source: 'guides-popup',
      page: window.location.pathname + window.location.search,
    });
    try { localStorage.setItem('sv-guide-got', '1'); } catch {}
    setSending(false);
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Free guides"
    >
      <div
        className="relative w-full max-w-xl bg-[#0f2c59] text-white rounded-[2rem] border border-[#1a3a6e] p-6 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded-full bg-black/30 border border-white/15 hover:bg-black/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex gap-5 sm:gap-7 items-start">
          <div className="hidden sm:flex shrink-0 -space-x-10">
            {GUIDES.map((g, i) => (
              <img key={g.key} src={g.cover} alt={`${g.title} guide cover`} className={`w-28 aspect-[17/22] object-cover rounded-lg border border-white/10 shadow-2xl ${i ? 'translate-y-4' : ''}`} />
            ))}
          </div>
          <div className="flex-1 min-w-0 pr-8 sm:pr-4">
            <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/50 mb-2">FREE FROM THE STUDIO</div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-[1.1] mb-3">Two guides for your 2027 project</h2>
            <p className="text-sm font-light text-white/70 leading-relaxed mb-5">
              Design That Pays, on the changes that raise a home's value, and 2027 Design Trends. Both PDFs, free.
            </p>
            {done ? (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0" />
                  <p className="text-sm font-medium">Your guides are ready.</p>
                </div>
                <div className="flex flex-col gap-2">
                  {GUIDES.map((g) => (
                    <a key={g.key} href={g.file} target="_blank" rel="noopener" className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-[#0f2c59] px-5 py-3 rounded-full hover:bg-white/90 transition-colors">
                      {g.title} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-2.5">
                <input name="name" type="text" autoComplete="name" placeholder="Your name" aria-label="Your name" className="w-full bg-black/20 border border-white/15 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50" />
                <input name="email" type="email" autoComplete="email" placeholder="Email address" aria-label="Email address" className="w-full bg-black/20 border border-white/15 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50" />
                {error && <p className="text-xs text-red-200 px-2">{error}</p>}
                <button type="submit" className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-white text-[#0f2c59] px-5 py-3.5 rounded-full hover:bg-white/90 transition-colors">
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <>SEND ME BOTH GUIDES <ArrowUpRight className="w-4 h-4" /></>}
                </button>
                <button type="button" onClick={() => setOpen(false)} className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 hover:text-white py-2 transition-colors">
                  NO THANKS
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
