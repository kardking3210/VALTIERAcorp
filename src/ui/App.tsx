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
function ParticleV(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas?.getContext('2d');
    if(!canvas||!ctx)return;
    const image=new Image();image.src='/images/valtiera-v.png';
    const count=100000, sample=document.createElement('canvas'), sampleCtx=sample.getContext('2d',{willReadFrequently:true});
    const pointer={x:-1000,y:-1000,active:false};
    let width=0,height=0,dpr=1,fieldX=0,fieldY=0,fieldW=0,fieldH=0,raf=0,last=0,quietAt=0,pointerUntil=0,points:any[]=[],pixels:ImageData|null=null;
    const resize=()=>{const r=canvas.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,1.35);width=Math.max(1,Math.round(r.width*dpr));height=Math.max(1,Math.round(r.height*dpr));canvas.width=width;canvas.height=height;const scale=Math.min(width/420,height/350);fieldW=420*scale;fieldH=350*scale;fieldX=(width-fieldW)/2;fieldY=(height-fieldH)/2;if(points.length){for(const p of points){p.x=fieldX+p.bx*fieldW;p.y=fieldY+p.by*fieldH;p.vx=0;p.vy=0}pixels=ctx.createImageData(width,height);draw(performance.now(),false)}};
    const draw=(now:number,animate:boolean)=>{
      if(!ctx||!pixels)return;
      const dt=Math.min(32,now-last||16);last=now;pointer.active=now<pointerUntil;
      if(animate){pixels.data.fill(0);let moving=false;
        for(let i=0;i<count;i++){const p=points[i],dx=p.x-pointer.x*dpr,dy=p.y-pointer.y*dpr,dist=Math.hypot(dx,dy);let tx=fieldX+p.bx*fieldW,ty=fieldY+p.by*fieldH;
          if(pointer.active&&dist<180*dpr){const push=(1-dist/(180*dpr))**2*42*dpr;tx+=dx/(dist||1)*push;ty+=dy/(dist||1)*push}
          const spring=.018*dt;p.vx=(p.vx+(tx-p.x)*spring)*.88;p.vy=(p.vy+(ty-p.y)*spring)*.88;p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;if(Math.abs(p.vx)+Math.abs(p.vy)>.08)moving=true;
          const x=p.x|0,y=p.y|0;if(x>=0&&x<width&&y>=0&&y<height){const k=(y*width+x)*4;pixels.data[k]=p.r;pixels.data[k+1]=p.g;pixels.data[k+2]=p.b;pixels.data[k+3]=p.a}
        }
        ctx.putImageData(pixels,0,0);
        if(moving||pointer.active||now<quietAt)raf=requestAnimationFrame(t=>draw(t,true));else raf=0;
      }else{
        pixels.data.fill(0);for(const p of points){const x=(fieldX+p.bx*fieldW)|0,y=(fieldY+p.by*fieldH)|0;if(x>=0&&x<width&&y>=0&&y<height){const k=(y*width+x)*4;pixels.data[k]=p.r;pixels.data[k+1]=p.g;pixels.data[k+2]=p.b;pixels.data[k+3]=p.a}}ctx.putImageData(pixels,0,0);
      }
    };
    image.onload=()=>{if(!sampleCtx)return;sample.width=420;sample.height=350;const scale=Math.min(390/image.width,320/image.height),w=image.width*scale,h=image.height*scale,x=(sample.width-w)/2,y=(sample.height-h)/2;sampleCtx.clearRect(0,0,sample.width,sample.height);sampleCtx.drawImage(image,x,y,w,h);const data=sampleCtx.getImageData(0,0,sample.width,sample.height).data,valid:number[]=[];for(let i=0;i<data.length;i+=4)if(data[i+3]>80)valid.push(i);if(!valid.length)return;
      points=Array.from({length:count},()=>{const k=valid[Math.random()*valid.length|0],px=(k/4)%sample.width,py=Math.floor(k/4/sample.width),bx=(px+Math.random())/sample.width,by=(py+Math.random())/sample.height;return{bx,by,x:fieldX+bx*fieldW,y:fieldY+by*fieldH,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,r:data[k],g:data[k+1],b:data[k+2],a:Math.min(215,data[k+3])}});pixels=ctx!.createImageData(width,height);draw(performance.now(),false);
    };
    const point=(e:PointerEvent)=>{if(reduced)return;const r=canvas.getBoundingClientRect();if(e.pointerType==='touch'&&e.buttons===0)return;pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointerUntil=performance.now()+150;quietAt=performance.now()+1050;if(!raf)raf=requestAnimationFrame(t=>draw(t,true))};
    const leave=()=>{pointerUntil=0;quietAt=performance.now()+1050;if(!raf)raf=requestAnimationFrame(t=>draw(t,true))};
    canvas.addEventListener('pointermove',point);canvas.addEventListener('pointerdown',point);canvas.addEventListener('pointerup',leave);canvas.addEventListener('pointerleave',leave);const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    return()=>{cancelAnimationFrame(raf);observer.disconnect();canvas.removeEventListener('pointermove',point);canvas.removeEventListener('pointerdown',point);canvas.removeEventListener('pointerup',leave);canvas.removeEventListener('pointerleave',leave);image.onload=null};
  },[reduced]);
  return <canvas ref={canvasRef} className="particle-v" aria-hidden="true"/>;
}function ConsultationForm(){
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
        <div className="hero-wordmark" aria-hidden="true">VALTIÉRA</div>
        <div className="hero-meta"><span>COMPANY CRYPTO TRANSACTIONS</span><span>RECEIVE · REVIEW · RECONCILE</span></div>
        <div className="hero-particle-wrap"><ParticleV/><span className="particle-caption">100,000 PARTICLES / ORIGINAL VALTIÉRA V</span><a className="particle-link particle-link-one" href="#solutions"><span>01</span> COMPANY FLOWS <ArrowUpRight size={13}/></a><a className="particle-link particle-link-two" href="#industries"><span>02</span> TAX & REPORTING <ArrowUpRight size={13}/></a></div>
        <div className="hero-card"><p className="eyebrow">PERSONALIZED SUBSCRIPTION PLATFORM</p><h1>One platform for<br/><em>company crypto.</em></h1><p className="hero-lead">Manage crypto receipts, business payments, treasury workflows and financial records in a platform configured around your company.</p><div className="hero-actions"><a className="button-orange" href="#contact">DISCUSS YOUR PLATFORM <ArrowUpRight size={15}/></a><a className="button-quiet" href="#solutions">SEE THE CAPABILITIES <ArrowDownRight size={15}/></a></div></div>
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
