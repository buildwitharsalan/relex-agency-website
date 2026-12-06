import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, Menu, X, Workflow, Bot, PhoneCall, MessageSquareText, Target, Sparkles, Zap, ShieldCheck, Check, ChevronDown, Mail, ArrowUp } from 'lucide-react'

const services = [
  { icon: Bot, n: '01', title: 'AI Agents & Assistants', desc: 'Purpose-built AI agents that understand requests, take action and support your team around the clock.' },
  { icon: MessageSquareText, n: '02', title: 'WhatsApp Automation', desc: 'Turn conversations into customer experiences with intelligent replies, routing and follow-ups.' },
  { icon: PhoneCall, n: '03', title: 'AI Voice Receptionists', desc: 'Handle inbound calls, answer common questions and capture enquiries with natural voice experiences.' },
  { icon: Target, n: '04', title: 'Lead Generation Systems', desc: 'Find, enrich and organize prospects so your team can focus on meaningful conversations.' },
  { icon: Workflow, n: '05', title: 'Workflow & CRM Automation', desc: 'Connect the tools you already use and remove repetitive handoffs from daily operations.' },
  { icon: Sparkles, n: '06', title: 'AI Content Workflows', desc: 'Research, create and organize content with human review built into the process.' },
]
const projects = [
  { tag: 'CONTENT AUTOMATION', title: 'CONTENT HUNTER PRO', desc: 'A content operations workflow designed to turn research into structured social content drafts.', chips: ['n8n', 'AI content', 'Google Sheets'], num: '01' },
  { tag: 'LEAD OPERATIONS', title: 'AI Lead Generation', desc: 'A prospect research pipeline that collects business details, evaluates fit and prepares personalized outreach.', chips: ['Google Places', 'n8n', 'Lead scoring'], num: '02' },
  { tag: 'EMAIL AUTOMATION', title: 'Gmail Auto Reply', desc: 'An enquiry-handling workflow that prepares and sends consistent responses to incoming messages.', chips: ['Gmail', 'n8n', 'Automation'], num: '03' },
]
const steps = [
  ['01', 'Discover', 'We learn how your business works, where time is lost and what a better process should achieve.'],
  ['02', 'Design', 'We map a practical solution around your tools, team and customer experience.'],
  ['03', 'Build', 'We develop, connect and test your automation with clear checkpoints and human oversight.'],
  ['04', 'Launch', 'We help you deploy, understand and improve the system as your business evolves.'],
]
function App() {
  const [menu, setMenu] = useState(false)
  const [faq, setFaq] = useState<number | null>(0)
  const [form, setForm] = useState({ name: '', email: '', need: '' })
  const [sent, setSent] = useState(false)
  const nav = [['Services','#services'],['Work','#work'],['Process','#process'],['About','#about']]
  const submit = (e: React.FormEvent) => { e.preventDefault(); const subject = encodeURIComponent('RELEX project enquiry'); const body = encodeURIComponent('Name: '+form.name+'\nEmail: '+form.email+'\nWhat I need: '+form.need); window.location.href = 'mailto:hello@relexautomation.com?subject='+subject+'&body='+body; setSent(true) }
  return <div className="site">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="header"><a className="brand" href="#top"><span className="brand-mark">R<span>.</span></span><span>RELEX<small>AI AUTOMATION</small></span></a>
      <nav className={menu?'nav open':'nav'}>{nav.map(([n,h])=><a key={n} href={h} onClick={()=>setMenu(false)}>{n}</a>)}<a href="#contact" className="nav-cta" onClick={()=>setMenu(false)}>Let's talk <ArrowUpRight size={15}/></a></nav>
      <button className="menu-btn" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> INTELLIGENT AUTOMATION FOR AMBITIOUS TEAMS</div>
          <h1>Make room for<br/><span className="gradient-text">what matters.</span></h1>
          <p className="hero-lead">We design AI-powered systems that take repetitive work off your plate — so your business can move forward with clarity.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#contact">Build your advantage <ArrowUpRight size={17}/></a><a className="text-link" href="#work">Explore our work <ArrowRight size={16}/></a></div>
          <div className="hero-proof"><span><Check size={14}/> Built around your workflow</span><span><Check size={14}/> Human-first automation</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract purple 3D automation visual"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orb"><div className="orb-core"/><div className="orb-shine"/></div><div className="float-card card-top"><span className="mini-icon"><Zap size={15}/></span><span><b>Workflow active</b><small>Systems connected</small></span><i/></div><div className="float-card card-bottom"><span className="mini-icon"><Workflow size={15}/></span><span><b>Less busywork</b><small>More room to grow</small></span></div><div className="art-caption">INTELLIGENCE IN MOTION <span>✳</span></div></div>
        <div className="hero-bottom"><span>INDEPENDENT AI AUTOMATION STUDIO</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="ticker"><div>THINK CLEARER <b>✳</b> WORK SMARTER <b>✳</b> BUILD BETTER SYSTEMS <b>✳</b> THINK CLEARER <b>✳</b> WORK SMARTER <b>✳</b> BUILD BETTER SYSTEMS <b>✳</b></div></section>
      <section className="section wrap" id="services"><div className="section-head"><div><div className="eyebrow">WHAT WE DO</div><h2>Good systems make<br/><span className="muted">great work possible.</span></h2></div><p>Practical automation, thoughtfully designed around the way your business actually works.</p></div>
        <div className="service-grid">{services.map((s,i)=><motion.article className="service-card" key={s.n} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><div className="card-topline"><span>{s.n} / SOLUTION</span><s.icon size={20}/></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={'Enquire about '+s.title}><ArrowUpRight size={18}/></a></motion.article>)}</div>
      </section>
      <section className="work-section" id="work"><div className="wrap section"><div className="section-head"><div><div className="eyebrow">SELECTED BUILDS</div><h2>Workflows with<br/><span className="muted">a purpose.</span></h2></div><p>A look at internal builds and workflow demonstrations. Each system starts with a real operational problem.</p></div>
        <div className="project-list">{projects.map((p,i)=><article className="project" key={p.num}><div className="project-visual"><div className="project-glow"/><div className="flow-node node-one"><Sparkles size={16}/><span>TRIGGER</span></div><div className="flow-line"/><div className="flow-node node-two"><Workflow size={16}/><span>PROCESS</span></div><div className="flow-line line-two"/><div className="flow-node node-three"><Check size={16}/><span>OUTPUT</span></div><span className="project-number">{p.num}</span></div><div className="project-info"><div className="eyebrow">{p.tag} · INTERNAL DEMO</div><h3>{p.title}</h3><p>{p.desc}</p><div className="chips">{p.chips.map(c=><span key={c}>{c}</span>)}</div></div><ArrowUpRight className="project-arrow" size={22}/></article>)}</div>
      </div></section>
      <section className="section wrap" id="process"><div className="section-head"><div><div className="eyebrow">A CLEARER WAY FORWARD</div><h2>From friction<br/><span className="muted">to flow.</span></h2></div><p>No mystery. No unnecessary complexity. Just a considered process and systems your team can understand.</p></div><div className="steps">{steps.map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></section>
      <section className="about-section" id="about"><div className="wrap about-inner"><div className="about-symbol">R<span>.</span><div className="symbol-ring"/></div><div><div className="eyebrow">A NOTE FROM RELEX</div><h2>Technology should<br/><span className="gradient-text">give time back.</span></h2><p>RELEX is an independent AI automation studio focused on making modern tools useful in the real world. We bring workflows, AI capabilities and business systems together to reduce repetitive work and create more space for people to do their best work.</p><p className="about-note">Thoughtful systems. Practical outcomes. Built with people in mind.</p><a className="text-link" href="#contact">Start a conversation <ArrowRight size={16}/></a></div></div></section>
      <section className="section wrap faq-section"><div className="section-head"><div><div className="eyebrow">GOOD TO KNOW</div><h2>Questions, <span className="muted">answered.</span></h2></div><p>A few things businesses often want to know before getting started.</p></div><div className="faq-list">{[['What can you automate?','We start with repetitive, rules-based work such as lead capture, enquiry routing, follow-ups, reporting and content operations. The right scope depends on your process.'],['Will automation replace my team?','Our goal is to support people, not remove the human touch. We design systems with review and handoff points wherever judgement or personal attention matters.'],['Can you connect the tools we already use?','Often, yes. We assess the tools, available integrations and access requirements during discovery before recommending an approach.'],['How do projects get started?','Share the process you want to improve. We will discuss the workflow, desired outcome, constraints and a sensible first step.']].map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaq(faq===i?null:i)}><span>{q}</span><ChevronDown className={faq===i?'rotate':''}/></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>
      <section className="contact-section" id="contact"><div className="wrap contact-grid"><div><div className="eyebrow"><span className="pulse"/> YOUR NEXT CHAPTER STARTS HERE</div><h2>Let's make<br/><span className="gradient-text">work flow.</span></h2><p>Tell us what is slowing your business down. We will help you explore what a smarter system could look like.</p><a className="contact-email" href="mailto:hello@relexautomation.com"><Mail size={17}/> hello@relexautomation.com <ArrowUpRight size={16}/></a><small className="contact-disclaimer">Replace this demo email with your official business inbox before launch.</small></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading">START A CONVERSATION <span>01 — 03</span></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="How should we address you?"/></label><label>Work email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label><label>What would you like to improve?<textarea required rows={3} value={form.need} onChange={e=>setForm({...form,need:e.target.value})} placeholder="Tell us a little about your workflow..."/></label><button className="btn btn-primary form-submit">Send enquiry <ArrowUpRight size={17}/></button>{sent&&<span className="form-hint">Your email app should open with your enquiry prepared.</span>}<span className="form-hint">This form opens your email app; no information is stored on this website.</span></form>
      </div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">R<span>.</span></span><span>RELEX<small>AI AUTOMATION</small></span></a><span>© {new Date().getFullYear()} RELEX. Thoughtfully automated.</span><a href="#top" className="back-top">BACK TO TOP <ArrowUp size={14}/></a></footer>
  </div>
}
export default App