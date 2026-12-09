import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { submitNetlifyForm, trackPixel } from '../lib/submitForm';

const PROJECT_TYPES = [
  'Home Addition',
  'Renovation / Remodel',
  'Interior Design',
  'Custom Cabinetry',
  'New Home Build',
  'Commercial Space',
  '3D Renderings'
];

const BUDGETS = [
  'Under $25k',
  '$25k – $75k',
  '$75k – $200k',
  '$200k+',
  'Not sure yet'
];

function validate(v: { name: string; email: string; phone: string }) {
  if (v.name.length < 2) return { field: 'name', msg: 'Please enter your name.' };
  if (!/^\S+@\S+\.\S+$/.test(v.email)) return { field: 'email', msg: 'Please enter a valid email address.' };
  if (v.phone.replace(/\D/g, '').length < 7) return { field: 'phone', msg: 'Please enter a valid phone number.' };
  return null;
}

const TIMELINES = [
  'As soon as possible',
  '1 – 3 months',
  '3 – 6 months',
  'Just exploring'
];

export function QuizFunnel() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  const isSubmitting = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const currentStepRef = useRef(1);
  const formRef = useRef<HTMLFormElement>(null);

  // Read whatever is actually in the inputs. Browser autofill (Safari/iPad "AutoFill Contact",
  // Chrome address autofill, password managers) can populate fields without React ever seeing
  // an onChange, which used to leave the submit button greyed out. The DOM is the source of truth.
  const readFields = () => {
    const f = formRef.current;
    if (!f) return { name: name.trim(), email: email.trim(), phone: phone.trim() };
    const get = (n: string) => (f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
    return { name: get('name').trim(), email: get('email').trim(), phone: get('phone').trim() };
  };
  const syncFromDom = () => {
    const v = readFields();
    if (v.name !== name) setName(v.name);
    if (v.email !== email) setEmail(v.email);
    if (v.phone !== phone) setPhone(v.phone);
  };

  useEffect(() => {
    currentStepRef.current = step;
  }, [step]);

  const handleOptionClick = (currentStep: number, type: string, value: string) => {
    if (currentStepRef.current !== currentStep) return;
    
    if (type === 'projectType') setProjectType(value);
    if (type === 'budget') setBudget(value);
    if (type === 'timeline') setTimeline(value);
    
    setStep(s => s + 1);
  };

  const isStep4Valid = validate({ name: name.trim(), email: email.trim(), phone: phone.trim() }) === null;


  // While the contact step is showing, keep React state in step with the DOM so autofilled
  // values are reflected immediately (Safari doesn't reliably fire input events on autofill).
  useEffect(() => {
    if (step !== 4) return;
    const id = window.setInterval(syncFromDom, 400);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, name, email, phone]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isSubmitting.current) return;

    const v = readFields();
    const problem = validate(v);
    if (problem) {
      setError(problem.msg);
      syncFromDom();
      const el = formRef.current?.elements.namedItem(problem.field) as HTMLInputElement | null;
      el?.focus();
      return;
    }
    setError('');
    isSubmitting.current = true;
    setIsSending(true);

    const description = `Project: ${projectType} | Budget: ${budget} | Timeline: ${timeline}`;

    // Resilient submit: fetch w/ timeout → sendBeacon → retry on /thank-you.
    // Works inside Instagram / Facebook / TikTok in-app browsers.
    const confirmed = await submitNetlifyForm({
      'form-name': 'lead',
      name: v.name,
      email: v.email,
      phone: v.phone,
      project_type: projectType,
      budget,
      timeline,
      description,
      source: 'quiz',
      page: typeof window !== 'undefined' ? window.location.pathname + window.location.search : '',
    });

    trackPixel('Lead');

    const q = new URLSearchParams({ name: v.name, email: v.email, projectType, sent: confirmed ? '1' : '0' });
    window.location.assign(`/thank-you?${q.toString()}`);
  };

  const getPercent = () => {
    if (step === 1) return 0;
    if (step === 2) return 33;
    if (step === 3) return 66;
    if (step === 4) return 100;
    return 100;
  };

  const progressPercent = getPercent();

  const renderStep1 = () => (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">What kind of project is it?</h3>
      <div className="space-y-3">
        {PROJECT_TYPES.map(opt => (
          <button
            key={opt}
            onClick={() => handleOptionClick(1, 'projectType', opt)}
            className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-[#1a3a6e] active:bg-[#1a3a6e] hover:border-[#1a3a6e] hover:shadow-[0_0_15px_rgba(15,44,89,0.5)] transition-all duration-300 flex justify-between items-center group"
          >
            <span className="text-sm font-medium text-white">{opt}</span>
            <ArrowRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">What budget range are you working with?</h3>
      <div className="space-y-3">
        {BUDGETS.map(opt => (
          <button
            key={opt}
            onClick={() => handleOptionClick(2, 'budget', opt)}
            className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-[#1a3a6e] active:bg-[#1a3a6e] hover:border-[#1a3a6e] hover:shadow-[0_0_15px_rgba(15,44,89,0.5)] transition-all duration-300 flex justify-between items-center group"
          >
            <span className="text-sm font-medium text-white">{opt}</span>
            <ArrowRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">When do you want to start?</h3>
      <div className="space-y-3">
        {TIMELINES.map(opt => (
          <button
            key={opt}
            onClick={() => handleOptionClick(3, 'timeline', opt)}
            className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-[#1a3a6e] active:bg-[#1a3a6e] hover:border-[#1a3a6e] hover:shadow-[0_0_15px_rgba(15,44,89,0.5)] transition-all duration-300 flex justify-between items-center group"
          >
            <span className="text-sm font-medium text-white">{opt}</span>
            <ArrowRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-2">Ready for your quote?</h3>
      <p className="text-white/60 text-sm font-light mb-8">
        We'll confirm your free 30-minute consultation and prepare an initial quote for your {projectType.toLowerCase() || 'project'}.
      </p>
      
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4 mb-8">
        <div>
          <label className="sr-only">Name</label>
          <input 
            type="text" 
            name="name"
            placeholder="Name" 
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            onBlur={syncFromDom}
            autoComplete="name"
            enterKeyHint="next"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>
        <div>
          <label className="sr-only">Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="Email" 
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            onBlur={syncFromDom}
            autoComplete="email"
            inputMode="email"
            enterKeyHint="next"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>
        <div>
          <label className="sr-only">Phone</label>
          <input 
            type="tel" 
            name="phone"
            placeholder="Phone Number" 
            value={phone}
            onChange={(e) => { setPhone(e.target.value); setError(''); }}
            onBlur={syncFromDom}
            autoComplete="tel"
            inputMode="tel"
            enterKeyHint="send"
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

      {error && (
        <p role="alert" className="text-xs text-red-300 -mb-4">{error}</p>
      )}
      <button
        type="submit"
        disabled={isSending}
        aria-busy={isSending}
        style={{ marginTop: '2rem' }}
        className={`w-full border font-bold tracking-widest uppercase py-4 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#1a3a6e] active:bg-[#1a3a6e] hover:text-white hover:border-[#1a3a6e] hover:shadow-[0_0_15px_rgba(15,44,89,0.5)] transition-all duration-300 flex justify-center items-center gap-2 text-xs ${isStep4Valid ? 'bg-white text-black border-transparent' : 'bg-white/70 text-black border-transparent'}`}
      >
        {isSending ? (<>SENDING… <Loader2 className="w-4 h-4 animate-spin" /></>) : (<>GET MY FREE CONSULTATION <ArrowRight className="w-4 h-4" /></>)}
      </button>
      </form>
      <p className="text-center text-[10px] text-white/40 uppercase tracking-widest mt-4">
        Free &middot; No obligation &middot; Takes 30 seconds
      </p>
    </motion.div>
  );


  return (
    <div id="quiz" className="w-full bg-[#121212] rounded-[2rem] border border-[#1a3a6e] p-6 md:p-8 flex flex-col relative overflow-hidden shadow-2xl">
      {step < 5 && (
        <div className="w-full mb-8">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase text-white/40 mb-3">
            <span>{step === 4 ? 'Last Step' : `Question ${step} of 3`}</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
          {step > 1 && (
            <button 
              onClick={() => setStep(s => s - 1)}
              className="text-[10px] text-white/40 hover:text-white uppercase tracking-widest mt-4 flex items-center gap-1 transition-colors"
            >
              &lsaquo; BACK
            </button>
          )}
        </div>
      )}

      <div className="relative flex-grow">
        <AnimatePresence mode="wait">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </AnimatePresence>
      </div>
    </div>
  );
}
