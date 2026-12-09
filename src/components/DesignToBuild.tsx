import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const STEPS = [
  { n: '01', t: 'Feasibility Study', d: 'A zoning and site review, two to three layouts in 3D, and a planning-level cost range for each. You know what is possible before you commit.' },
  { n: '02', t: 'Design', d: 'Concept set, interior design, custom cabinetry and the drawing set your builder prices and builds from.' },
  { n: '03', t: 'Build', d: 'We stay with the project through construction, working alongside trusted contractor partners or the builder you already have.' },
];

const BLOG = [
  { href: '/blog/what-is-a-feasibility-study-for-a-home-addition/', t: 'What is a feasibility study, and why do one first?' },
  { href: '/blog/do-i-need-a-permit-to-renovate-in-nyc/', t: 'Do I need a permit to renovate in NYC?' },
  { href: '/blog/staten-island-home-addition-zoning-guide/', t: 'Staten Island home additions: a zoning guide' },
  { href: '/blog/new-jersey-home-addition-rules-setbacks-lot-coverage/', t: 'Home additions in New Jersey: what your town allows' },
  { href: '/blog/custom-cabinetry-vs-semi-custom-vs-stock/', t: 'Custom vs semi-custom vs stock cabinetry' },
];

// "Design to build" path + latest articles. Plain anchors so crawlers can follow every link.
export function DesignToBuild({ onStart }: { onStart: () => void }) {
  return (
    <section id="design-to-build" className="mt-8 col-span-2 md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
      <div className="md:col-span-7 bg-[#121212] rounded-[2rem] border border-white/5 p-6 md:p-12 shadow-2xl">
        <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/70 inline-block mb-6">
          FROM FIRST IDEA TO FINISHED SPACE
        </div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-8">One studio, from study to build</h2>
        <div className="border-t border-white/10">
          {STEPS.map((s) => (
            <div key={s.n} className="flex gap-5 md:gap-8 py-5 border-b border-white/10">
              <span className="text-xs font-bold tracking-widest text-[#86A3D6] pt-1">{s.n}</span>
              <div>
                <h3 className="text-lg md:text-xl font-medium tracking-tight mb-1">{s.t}</h3>
                <p className="text-sm md:text-base font-light text-white/60 leading-relaxed">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm font-light text-white/50 leading-relaxed mt-6 mb-6 max-w-xl">
          We work remotely with clients anywhere, with a focus on Staten Island, New York City and New Jersey.
        </p>
        <button
          onClick={onStart}
          className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase bg-[#0f2c59] border border-[#1a3a6e] text-white px-5 py-3.5 rounded-full hover:bg-[#1a3a6e] transition-colors"
        >
          START WITH A FEASIBILITY STUDY <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
      <div id="blog" className="md:col-span-5 bg-white text-black rounded-[2rem] p-6 md:p-10 shadow-2xl flex flex-col">
        <div className="text-xs font-bold tracking-widest uppercase mb-6">FROM THE BLOG</div>
        <div className="border-t border-black/10 flex-1">
          {BLOG.map((b) => (
            <a key={b.href} href={b.href} className="group flex items-center justify-between gap-4 py-4 border-b border-black/10">
              <span className="text-base md:text-lg font-medium tracking-tight leading-snug group-hover:text-[#0f2c59] transition-colors">{b.t}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-black/40 group-hover:text-[#0f2c59]" />
            </a>
          ))}
        </div>
        <a href="/blog/" className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase">
          ALL ARTICLES <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
