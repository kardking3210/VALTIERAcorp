import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleDollarSign, LockKeyhole, Menu, Database, ShieldCheck, WalletCards, Workflow, X } from 'lucide-react';

type LegalPage = 'privacy' | 'terms' | null;
const services = [
  { n:'01', title:'Crypto receipts', copy:'Bring customer and partner payments into a process configured for your supported assets and channels.', icon:CircleDollarSign, wide:true },
  { n:'02', title:'Company payouts', copy:'Prepare, review and record outgoing digital-asset payments using your agreed workflow.', icon:ArrowUpRight },
  { n:'03', title:'Transaction approvals', copy:'Route payment requests through the review steps and roles your company defines.', icon:ShieldCheck },
  { n:'04', title:'Treasury visibility', copy:'Review supported wallet activity and cash movement alongside business payment records.', icon:WalletCards },
  { n:'05', title:'Reconciliation', copy:'Match transaction activity with invoices, fees and internal references, then flag exceptions for review.', icon:Workflow },
  { n:'06', title:'Finance & tax records', copy:'Keep transaction history and supporting details organized for finance review and adviser handoff.', icon:Database, wide:true },
];
const industries = ['Commerce & marketplaces','Technology','Professional services','Trade & logistics','Business services'];
const workflows = ['Customer crypto receipts','Supplier and operating payments','Transaction approvals','Treasury visibility','Payment reconciliation','Finance and tax reporting'];
const steps = [
  ['01','Map the workflow','Document how crypto enters or leaves the business, who reviews activity and where records go.'],
  ['02','Set the scope','Agree supported assets, transaction steps, team roles, reports and integration boundaries.'],
  ['03','Configure the platform','Shape the workspace and connect the agreed business systems around those requirements.'],
  ['04','Operate with support','Use the platform for scoped transaction workflows, records and ongoing technical support.'],
];
const assurances: [string, string, typeof ShieldCheck][] = [
  ['Team access','Set user roles and permissions around your company’s responsibilities.',LockKeyhole],
  ['Transaction review','Define the approval steps used for outgoing payment workflows.',ShieldCheck],
  ['Activity history','Keep payment status changes and review actions together with transaction records.',Activity],
  ['Wallet connections','Agree which wallets and providers are in scope and how they connect.',WalletCards],
  ['Data boundaries','Document hosting, access, retention and system responsibilities.',Database],
  ['Compliance workflows','Map requirements with your legal and compliance advisers; no approval is implied.',Workflow],
];
function Reveal({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}){
  const reduce=useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:reduce?0:.68,delay,ease:[.22,.7,.2,1]}}>{children}</motion.div>;
}
function ConsultationForm(){
  const [busy,setBusy]=useState(false),[success,setSuccess]=useState(false),[error,setError]=useState('');
  const [values,setValues]=useState({name:'',email:'',company:'',industry:'',country:'',requirements:''});
  const update=(key:keyof typeof values,value:string)=>setValues(v=>({...v,[key]:value}));
  const submit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();setBusy(true);setError('');setSuccess(false);
    try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,website:(e.currentTarget.elements.namedItem('website') as HTMLInputElement)?.value||''})});const data=await r.json();if(!r.ok)throw new Error(data.error||'We couldn’t send your request just now.');setSuccess(true);setValues({name:'',email:'',company:'',industry:'',country:'',requirements:''})}
    catch(err){setError(err instanceof Error?err.message:'Unable to send your request. Please email us directly.')}finally{setBusy(false)}
  };
  const mailto=`mailto:valtieracorp@gmail.com?subject=${encodeURIComponent(`Platform consultation — ${values.company||values.name}`)}&body=${encodeURIComponent(`Name: ${values.name}\nBusiness email: ${values.email}\nCompany: ${values.company}\nCompany activity: ${values.industry}\nCountry: ${values.country}\n\nPlatform requirements:\n${values.requirements}`)}`;
  return <div className="form-wrap"><div className="form-intro"><span className="eyebrow">PLATFORM CONSULTATION</span><h3>Map your crypto<br/>workflow.</h3><p>Describe the crypto payment or finance workflow you want the platform to support. Our team will reply to your business email.</p><a href="mailto:valtieracorp@gmail.com" className="form-email">valtieracorp@gmail.com <ArrowUpRight size={15}/></a><div className="form-note"><LockKeyhole size={14}/><span>We use the details you provide to respond. Please do not include passwords, wallet keys or account data.</span></div></div>
    <form className="consultation-form" onSubmit={submit}>
      <div className="form-row"><label>Full name<input autoComplete="name" minLength={2} maxLength={100} required value={values.name} onChange={e=>update('name',e.target.value)} placeholder="Your name"/></label><label>Business email<input type="email" autoComplete="email" maxLength={254} required value={values.email} onChange={e=>update('email',e.target.value)} placeholder="you@company.com"/></label></div>
      <div className="form-row"><label>Company name<input autoComplete="organization" minLength={2} maxLength={120} required value={values.company} onChange={e=>update('company',e.target.value)} placeholder="Company name"/></label><label>Company activity<select required value={values.industry} onChange={e=>update('industry',e.target.value)}><option value="" disabled>Select a company activity</option>{industries.map(i=><option key={i}>{i}</option>)}<option>Other</option></select></label></div>
      <label>Country<input autoComplete="country-name" maxLength={80} required value={values.country} onChange={e=>update('country',e.target.value)} placeholder="Country where you operate"/></label>
      <label>What should the platform handle?<textarea required minLength={20} maxLength={3000} rows={4} value={values.requirements} onChange={e=>update('requirements',e.target.value)} placeholder="Describe the crypto payments, finance steps and records you need it to support."/></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      {error&&<div className="form-message error" role="alert">{error}<a href={mailto}>Email the team directly <ArrowUpRight size={13}/></a></div>}
      {success&&<div className="form-message success" role="status"><Check size={16}/> Thank you. Your enquiry has been sent to our team.</div>}
      <button className="button-orange submit-button" disabled={busy}>{busy?'SENDING…':'REQUEST A PLATFORM CONSULTATION'} <ArrowUpRight size={16}/></button>
      <p className="form-disclosure">We’ll use your information only to respond to this request. Please don’t include account credentials or sensitive financial data.</p>
    </form>
  </div>;
}
function LegalDialog({page,onClose}:{page:LegalPage;onClose:()=>void}){
  const dialogRef=useRef<HTMLDialogElement>(null);
  useEffect(()=>{dialogRef.current?.showModal()},[]);
  if(!page)return null;
  const privacy=page==='privacy';
  return <dialog ref={dialogRef} className="legal-dialog" aria-labelledby="legal-title" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)dialogRef.current?.close()}}><button className="icon-button legal-close" aria-label="Close" onClick={()=>dialogRef.current?.close()}><X size={18}/></button><span className="eyebrow">VALTIÉRAcorp / LEGAL</span><h2 id="legal-title">{privacy?'Privacy notice':'Terms of use'}</h2><p>{privacy?'We use the information submitted through the consultation form to respond to your enquiry. It is sent to the email service configured for this site. Contact valtieracorp@gmail.com with questions about a submission or to request its deletion.':'This website describes VALTIÉRAcorp’s crypto transaction platform at a general level. Supported assets, transaction workflows, integrations, availability, custodial arrangements and compliance responsibilities depend on the agreed scope and written client terms. Website content is not financial, legal or tax advice.'}</p><p>{privacy?'Please do not submit passwords, wallet keys, account credentials or sensitive financial records through this website.':'The website and its content are provided for information and may be updated. Applicable service terms will be set out in the client agreement.'}</p><button className="button-orange" onClick={()=>dialogRef.current?.close()}>CLOSE <X size={14}/></button></dialog>;
}export default function App(){
  const [menuOpen,setMenuOpen]=useState(false),[legal,setLegal]=useState<LegalPage>(null);
  const closeMenu=()=>setMenuOpen(false);
  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="VALTIÉRAcorp home"><img src="/images/valtiera-logo.png" alt="VALTIÉRA"/><span>CRYPTO TRANSACTION PLATFORM</span></a>
      <button className="menu-button icon-button" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'main-nav open':'main-nav'} aria-label="Main navigation">
        <a href="#solutions" onClick={closeMenu}>Platform</a><a href="#approach" onClick={closeMenu}>How it works</a><a href="#industries" onClick={closeMenu}>Tax planning</a><a href="#infrastructure" onClick={closeMenu}>Controls</a><a href="#contact" className="nav-contact" onClick={closeMenu}>Contact <ArrowUpRight size={13}/></a>
      </nav>
      <a className="header-cta" href="#contact">DISCUSS YOUR PLATFORM <ArrowUpRight size={14}/></a>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-topography" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="none"><g fill="none"><path d="M-90 155C150 3 302 66 398 188S585 370 721 257 865 70 1018 93 1275 274 1519 93"/><path d="M-95 177C132 36 293 89 381 210s189 189 321 78 180-180 319-160 260 170 501 5"/><path d="M-98 202C121 69 279 116 363 234s186 178 315 77 183-169 313-151 246 160 490 18"/><path d="M-96 230C97 103 267 145 345 258s179 162 309 77 180-151 304-134 231 150 467 32"/><path d="M-88 262C77 143 246 176 324 284s176 151 300 75 176-138 294-122 220 138 441 47"/><path d="M-75 296C46 183 223 211 302 310s171 139 290 72 167-126 279-109 210 123 416 62"/><path d="M-55 332C16 225 193 247 276 338s164 127 278 68 157-113 265-95 197 106 389 78"/><path d="M-25 371C-3 269 163 287 251 368s154 115 263 63 148-98 248-80 180 87 359 94"/></g><g className="contours-right" fill="none"><path d="M838 858c145-213 250-207 364-115s149 103 278-40"/><path d="M812 879c156-230 266-224 381-131s153 106 303-54"/><path d="M783 900c166-247 281-241 399-146s157 109 328-69"/><path d="M749 922c178-264 298-258 418-161s161 112 354-84"/><path d="M708 944c194-284 319-278 442-178s166 115 380-98"/></g></svg></div>
        <div className="hero-meta"><span>COMPANY CRYPTO TRANSACTIONS</span><span>RECEIVE · REVIEW · RECONCILE</span></div>
        <div className="hero-layout">
          <div className="hero-card"><p className="eyebrow"><i/> PERSONALIZED SUBSCRIPTION PLATFORM</p><h1>One platform for<br/><em>company crypto.</em></h1><p className="hero-lead">Manage crypto receipts, business payments, treasury workflows and financial records in a platform configured around your company.</p><div className="hero-actions"><a className="button-orange" href="#contact">DISCUSS YOUR PLATFORM <ArrowUpRight size={15}/></a><a className="button-quiet" href="#solutions">SEE THE CAPABILITIES <ArrowDownRight size={15}/></a></div></div>
          <div className="hero-art" aria-label="A visual map of a company crypto transaction moving through the VALTIÉRA V workflow">
            <div className="flow-art-top"><span>THE VALTIÉRA FLOW</span><span>01—03 / COMPANY WORKFLOW</span></div>
            <svg className="flow-mark" viewBox="0 0 600 470" role="img" aria-labelledby="flow-title flow-desc">
              <title id="flow-title">The VALTIÉRA transaction flow</title><desc id="flow-desc">A silver V structure connects incoming funds, company review and reconciled financial records.</desc>
              <defs><linearGradient id="silver-rail" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff"/><stop offset=".34" stopColor="#aeb7bd"/><stop offset=".58" stopColor="#f8fafb"/><stop offset="1" stopColor="#87939b"/></linearGradient><linearGradient id="violet-rail" x1="0" x2="1"><stop stopColor="#7563dc"/><stop offset="1" stopColor="#a58aff"/></linearGradient><linearGradient id="flow-line" x1="0" x2="1"><stop stopColor="#6950bd" stopOpacity="0"/><stop offset=".48" stopColor="#6950bd"/><stop offset="1" stopColor="#f06e1b"/></linearGradient><filter id="violet-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter></defs>
              <g className="flow-grid"><path d="M0 95H600M0 190H600M0 285H600M0 380H600M100 0V470M200 0V470M300 0V470M400 0V470M500 0V470"/></g>
              <g className="flow-orbits"><path d="M44 106C187 45 382 53 555 127"/><path d="M20 365C183 420 412 419 576 337"/><path d="M35 130C88 278 132 358 268 408C391 383 475 225 560 94"/></g>
              <path className="v-halo" d="M142 94L280 364L462 88"/>
              <path className="v-rail" d="M142 94L280 364L462 88"/>
              <path className="v-accent" d="M352 255L462 88"/>
              <path className="flow-trace" d="M20 139C112 139 154 136 198 205L280 364L392 194C425 144 460 119 580 119"/>
              <circle className="flow-dot dot-one" r="5"><animateMotion dur="7s" repeatCount="indefinite" path="M20 139C112 139 154 136 198 205L280 364L392 194C425 144 460 119 580 119"/></circle>
              <circle className="flow-dot dot-two" r="3"><animateMotion dur="7s" begin="-3.5s" repeatCount="indefinite" path="M20 139C112 139 154 136 198 205L280 364L392 194C425 144 460 119 580 119"/></circle>
              <g className="flow-node node-in"><circle r="6"/><circle className="node-ring" r="13"/><path d="M-20 0H20"/></g><g className="flow-node node-review"><circle r="6"/><circle className="node-ring" r="13"/><path d="M-20 0H20"/></g><g className="flow-node node-record"><circle r="6"/><circle className="node-ring" r="13"/><path d="M-20 0H20"/></g>
            </svg>
            <a href="#solutions" className="flow-label flow-label-in"><span>01 / RECEIVE ↗</span><b>Funds arrive</b></a>
            <a href="#infrastructure" className="flow-label flow-label-review"><span>02 / REVIEW ↗</span><b>Team-defined controls</b></a>
            <a href="#industries" className="flow-label flow-label-record"><span>03 / RECORD ↗</span><b>Ready to reconcile</b></a>
            <div className="flow-art-bottom"><span>ONE CONNECTED PROCESS</span><span>RECEIVE <i>→</i> REVIEW <i>→</i> RECONCILE</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>VALTIÉRA / CRYPTO TRANSACTION OPERATIONS</span><a href="#about">SCROLL TO EXPLORE <ChevronDown size={13}/></a></div>
      </section>
      <section className="about section-paper" id="about"><div className="section-rail"><span>01 / THE PLATFORM</span><span>ONE SUBSCRIPTION · CONFIGURED TO SCOPE</span></div><div className="about-content"><Reveal><p className="eyebrow dark-eyebrow">COMPANY CRYPTO OPERATIONS</p><h2>One platform.<br/><em>Your company’s flows.</em></h2></Reveal><Reveal className="about-aside" delay={.1}><p>VALTIÉRA brings crypto receipts, outgoing payments, team reviews, treasury activity and reconciliation into a workspace shaped around your finance process.</p><p>We agree the platform scope with your team, then provide access and ongoing technical support through a subscription.</p><a href="#approach" className="under-link">HOW THE SUBSCRIPTION WORKS <ArrowRight size={15}/></a></Reveal></div><div className="about-bottom"><span>RECEIVE / REVIEW / RECONCILE</span><span>PLATFORM ACCESS <i>—</i> CONFIGURATION <i>—</i> SUPPORT</span></div></section>
      <section className="solutions" id="solutions"><div className="solutions-head"><Reveal><p className="eyebrow"><i/> 02 / PLATFORM CAPABILITIES</p><h2>From crypto payment<br/><em>to reconciled record.</em></h2></Reveal><Reveal className="solutions-aside" delay={.1}><p>One configured workspace for everyday crypto transaction operations and the finance work that follows.</p></Reveal></div><div className="solution-grid">{services.map((s,i)=><Reveal key={s.n} delay={i*.045} className={`solution-item ${s.wide?'solution-wide':''}`}><div className="solution-top"><span>{s.n} / 06</span><s.icon size={20} strokeWidth={1.25}/></div><h3>{s.title}</h3><p>{s.copy}</p><span className="solution-rule"/></Reveal>)}</div><div className="solutions-foot"><span>COLLECT</span><i>×</i><span>REVIEW</span><i>×</i><span>RECONCILE</span><i>×</i><span>REPORT</span></div></section>
      <section className="approach section-paper" id="approach"><div className="section-rail"><span>03 / HOW THE SUBSCRIPTION WORKS</span><span>FROM WORKFLOW MAP TO ONGOING USE</span></div><div className="approach-heading"><Reveal><p className="eyebrow dark-eyebrow">CONFIGURED WITH YOUR TEAM</p><h2>Built around<br/><em>how you move money.</em></h2></Reveal><Reveal className="approach-intro" delay={.1}><p>Agree supported assets, transaction steps, team roles, records and integrations before the platform is configured.</p><span>MAP → SCOPE → CONFIGURE → OPERATE</span></Reveal></div><div className="steps-list">{steps.map(([n,title,copy],i)=><Reveal key={n} delay={i*.06} className="step-row"><span className="step-num">{n}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}</div></section>
      <section className="industries" id="industries"><div className="industry-copy"><Reveal><p className="eyebrow"><i/> 04 / FINANCE & TAX PLANNING</p><h2>Clearer records.<br/><em>Better tax decisions.</em></h2><p>Keep transaction activity and supporting details organized so your finance team and tax adviser can review fees, business context and reporting obligations. Reliable records can support lawful tax planning; the platform does not promise a lower tax bill.</p></Reveal></div><div className="industry-list">{workflows.map((name,i)=><Reveal key={name} delay={i*.035} className="industry-row"><span>0{i+1}</span><b>{name}</b></Reveal>)}</div><p className="tax-disclaimer">Tax treatment depends on your jurisdiction and company circumstances. VALTIÉRA provides transaction workflows and records, not tax advice or guaranteed tax savings.</p></section>
      <section className="security section-paper" id="infrastructure"><div className="section-rail"><span>05 / ACCESS & TRANSACTION CONTROLS</span><span>DEFINED BEFORE IMPLEMENTATION</span></div><div className="security-head"><Reveal><p className="eyebrow dark-eyebrow">SET THE WORKFLOW BOUNDARIES</p><h2>Know who can act.<br/><em>Know what gets recorded.</em></h2></Reveal><Reveal className="security-aside" delay={.1}><p>Roles, approval steps, connected providers, data handling and operational responsibilities are agreed with your team and documented in the platform scope.</p></Reveal></div><div className="assurance-grid">{assurances.map(([title,copy,Icon],i)=><Reveal key={title} delay={i*.05} className="assurance-item"><Icon size={20} strokeWidth={1.3}/><h3>{title as string}</h3><p>{copy as string}</p></Reveal>)}</div><p className="security-disclaimer">Supported assets, integrations, transaction execution, custody arrangements and regulatory responsibilities vary by jurisdiction and agreed scope. No licence, certification or regulatory approval is implied.</p></section>
      <section className="consultation" id="contact"><div className="consultation-head"><Reveal><p className="eyebrow"><i/> 06 / START WITH YOUR WORKFLOW</p><h2>What should your crypto platform <em>handle?</em></h2><p>Tell us how your company receives, sends and records crypto. We’ll use that to scope a platform around your finance operation.</p></Reveal></div><Reveal><ConsultationForm/></Reveal></section>
    </main>
    <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a className="brand footer-logo" href="#top"><img src="/images/valtiera-logo.png" alt="VALTIÉRAcorp"/></a><p>A personalized subscription platform<br/>for company crypto transactions.</p></div><div className="footer-column"><span>PLATFORM</span><a href="#solutions">Capabilities</a><a href="#approach">How it works</a><a href="#infrastructure">Controls</a><a href="#industries">Finance & tax records</a></div><div className="footer-column"><span>CONNECT</span><a href="mailto:valtieracorp@gmail.com">valtieracorp@gmail.com</a><a href="#contact">Discuss your platform <ArrowUpRight size={13}/></a></div><div className="footer-column"><span>INFORMATION</span><button onClick={()=>setLegal('privacy')}>Privacy notice</button><button onClick={()=>setLegal('terms')}>Terms of use</button></div></div><div className="footer-bottom"><span>© 2026 VALTIÉRAcorp. ALL RIGHTS RESERVED.</span><span>CRYPTO TRANSACTION OPERATIONS</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    <LegalDialog page={legal} onClose={()=>setLegal(null)}/>
  </div>;
}
