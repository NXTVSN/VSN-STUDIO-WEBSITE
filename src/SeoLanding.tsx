import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { QuizFunnel } from './components/QuizFunnel';

export default function SeoLanding() {
  useEffect(() => {
    document.title = "Free Design Consultation | Additions, Renovations, Interiors & Custom Cabinetry | Studio Visionary";
    
    const metaDesc = document.createElement('meta');
    metaDesc.name = "description";
    metaDesc.content = "Book a free 30-minute design consultation. Feasibility studies, home additions and renovations, interior design, custom cabinetry (design, supply and install), and 3D visualization. Staten Island, NYC, New Jersey and remote.";
    document.head.appendChild(metaDesc);
    const metaKeywords = document.createElement('meta');
    metaKeywords.name = "keywords";
    metaKeywords.content = "interior design, home renovation design, home addition design, feasibility study, custom cabinetry, kitchen design, Staten Island, NYC, New Jersey, concept design, residential design, commercial interior design, spatial branding, 3D rendering, 3D visualization, luxury home remodeling design";
    document.head.appendChild(metaKeywords);
    
    return () => {
      document.head.removeChild(metaDesc);
      document.head.removeChild(metaKeywords);
    };
  }, []);

  const scrollToQuiz = () => {
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#111] min-h-screen text-white font-sans selection:bg-white/30 selection:text-white pb-20 relative overflow-hidden">
      {/* Subtle Background Image */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#111]/90 mix-blend-multiply z-10" />
        <img 
          src="/og-image.jpg" 
          alt="" 
          className="w-full h-full object-cover opacity-10 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-transparent to-[#111] z-20" />
      </div>

      <header className="p-6 md:p-8 border-b border-white/10 sticky top-0 bg-[#111]/90 backdrop-blur-md z-50 flex justify-between items-center relative">
        <div className="max-w-[1400px] w-full mx-auto flex justify-between items-center">
          <div className="text-xs font-bold tracking-widest uppercase">
            STUDIO VISIONARY
          </div>
          <div className="flex gap-4 text-[10px] font-bold tracking-widest uppercase text-white/50">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href="/blog/" className="hover:text-white transition-colors">Blog</a>
            <a href="https://www.instagram.com/noahvilleroel/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="https://www.linkedin.com/in/noahvilleroel/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </header>
      
      <main className="w-full relative z-10">
        <section className="w-full max-w-[1400px] mx-auto p-6 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start min-h-[80vh]">
          <div className="flex flex-col pt-4 lg:pt-12">
            <div className="self-start px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/70 mb-6">
              Planning an addition, renovation or new interior?
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter mb-6 leading-[1.1] text-[#1a3a6e]">
              Get a Free 30-Minute Design Consultation + Initial Quote
            </h1>
            <p className="text-lg text-white/50 font-light mb-10 max-w-xl">
              Tell us about your project in 3 quick taps. We'll review your answers before the call and come prepared with ideas, a realistic path from design to construction, and an initial quote. Free.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/80 font-light">
                <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0" />
                <span>Free 30-minute consultation with the studio founder</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 font-light">
                <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0" />
                <span>Feasibility Study: know what your property allows and what it costs before you commit</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 font-light">
                <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0" />
                <span>Interior design and custom cabinetry, designed, supplied, and installed</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 font-light">
                <CheckCircle2 className="w-5 h-5 text-white/40 shrink-0" />
                <span>From design through construction with trusted contractor partners</span>
              </li>
            </ul>
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-xl">
              {[['01', 'Study', 'What is possible, and what it costs'], ['02', 'Design', 'Drawings, interiors, cabinetry'], ['03', 'Build', 'With contractor partners']].map(([n, t, d]) => (
                <div key={n}>
                  <div className="text-[10px] font-bold tracking-widest text-[#86A3D6] mb-2">{n}</div>
                  <div className="text-base font-medium mb-1">{t}</div>
                  <div className="text-xs font-light text-white/50 leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs font-light text-white/40 max-w-xl">Serving Staten Island, New York City, and New Jersey in person, and clients anywhere remotely.</p>
          </div>
          
          <div className="w-full">
            <QuizFunnel />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-white/40 tracking-widest uppercase relative z-10">
        <p>&copy; {new Date().getFullYear()} Studio Visionary. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy</a>
          <a href="/terms" className="hover:text-white transition-colors">Terms</a>
        </div>
      </footer>
    </div>
  );
}
