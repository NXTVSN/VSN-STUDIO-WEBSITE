import { useEffect } from 'react';
import { TrendsGuide } from './components/TrendsGuide';

// Standalone page for the two free guides: one link to share in ads, emails and social posts.
export default function Guides() {
  useEffect(() => {
    document.title = 'Free 2027 Home Design Guides (PDF) | Studio Visionary';
  }, []);
  return (
    <div className="min-h-screen font-sans bg-[#0a0a0a] text-white selection:bg-white selection:text-black">
      <header className="max-w-6xl mx-auto px-5 md:px-8 py-6 flex items-center justify-between text-[10px] font-bold tracking-widest uppercase">
        <a href="/" className="text-xs">STUDIO VISIONARY</a>
        <nav className="flex items-center gap-5 md:gap-8">
          <a href="/services/" className="hover:text-white/60 transition-colors hidden sm:block">SERVICES</a>
          <a href="/blog/" className="hover:text-white/60 transition-colors hidden sm:block">BLOG</a>
          <a href="/campaign" className="bg-[#0f2c59] border border-[#1a3a6e] px-5 py-3 rounded-full hover:bg-[#1a3a6e] transition-colors">START A PROJECT</a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-3 md:px-8 pb-16">
        <div className="px-2 md:px-0 pt-8 md:pt-14 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">Free guides for planning a 2027 home project</h1>
          <p className="text-base md:text-lg font-light text-white/60 leading-relaxed mt-5">
            Two PDFs from the studio: which design changes raise a home's value, and the colors, materials and styles shaping 2027.
          </p>
        </div>
        <TrendsGuide />
        <div className="mt-10 px-2 md:px-0 flex flex-wrap gap-x-8 gap-y-3 text-[10px] font-bold tracking-widest uppercase text-white/50">
          <a href="/feasibility-study/" className="hover:text-white transition-colors">Feasibility Study</a>
          <a href="/interior-design/" className="hover:text-white transition-colors">Interior Design</a>
          <a href="/services/" className="hover:text-white transition-colors">All services</a>
          <a href="/blog/" className="hover:text-white transition-colors">Blog</a>
          <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy</a>
        </div>
      </main>
    </div>
  );
}
