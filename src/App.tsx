import { useState } from 'react'
import Admin from './Admin'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, Menu, X, Workflow, Bot, PhoneCall, MessageSquareText, Target, Sparkles, ShieldCheck, Check, ChevronDown, Mail, ArrowUp, Plus, Minus, Command, MoveUpRight } from 'lucide-react'

const services = [
  { icon: Bot, no: '01', title: 'AI agents & copilots', desc: 'Purpose-built assistants that understand requests, work across your tools and keep people in control.' },
  { icon: MessageSquareText, no: '02', title: 'WhatsApp experiences', desc: 'Turn everyday conversations into structured support, qualification and follow-up journeys.' },
  { icon: PhoneCall, no: '03', title: 'Voice receptionists', desc: 'Capture inbound enquiries, answer routine questions and route conversations to the right person.' },
  { icon: Target, no: '04', title: 'Lead intelligence', desc: 'Research prospects, enrich business data and prepare relevant outreach for your sales pipeline.' },
  { icon: Workflow, no: '05', title: 'Operations & CRM', desc: 'Connect the systems you already use and remove repetitive hand-offs from daily operations.' },
  { icon: Sparkles, no: '06', title: 'Content systems', desc: 'Build repeatable research and content workflows with quality checks and human review.' },
]
const projects = [
  { no: '01', tag: 'CONTENT OPERATIONS', title: 'Content intelligence engine', desc: 'A research-to-draft pipeline with originality checks, editorial review and a structured publishing dashboard.', stack: 'n8n / OpenRouter / Google Sheets', status: 'Internal workflow build' },
  { no: '02', tag: 'SALES OPERATIONS', title: 'Prospect research pipeline', desc: 'A business discovery workflow that gathers public details, identifies relevant opportunities and prepares tailored outreach.', stack: 'Google Places / n8n / Sheets', status: 'Internal workflow build' },
  { no: '03', tag: 'CUSTOMER EXPERIENCE', title: 'Inbox response assistant', desc: 'An enquiry workflow that classifies incoming messages and prepares consistent, context-aware responses.', stack: 'Gmail / Gemini / n8n', status: 'Internal workflow build' },
]
const process = [
  ['01', 'Understand', 'We map the process, the people involved and the outcome that actually matters.'],
  ['02', 'Architect', 'We design the right system around your tools, constraints and customer journey.'],
  ['03', 'Engineer', 'We build, connect and test each moving part with clear checkpoints and human oversight.'],
  ['04', 'Improve', 'We launch carefully, document the system and refine it as your operations evolve.'],
]
const faqs = [
  ['What kind of work can Arsalan Studio automate?', 'We focus on practical business processes such as lead capture, enquiry handling, follow-ups, reporting, content operations and connecting business tools. The right scope depends on your process.'],
  ['Will automation replace our team?', 'No. We design systems to support people by reducing repetitive work, with review and hand-off points wherever human judgement matters.'],
  ['Can you work with our existing tools?', 'Often, yes. We first review the tools, available integrations, access requirements and data flow before recommending an implementation.'],
  ['How do projects begin?', 'Start with a short conversation about your process and the outcome you want. We will clarify the scope and suggest a sensible first step.'],
]
function App() {
  if (window.location.hash === '#admin' || new URLSearchParams(window.location.search).get('admin') === '1') return <Admin />
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', need: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setSent(false)
    setSendError(false)
    try {
      const response = await fetch('https://arsalan786.app.n8n.cloud/webhook/relex-project-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Enquiry could not be sent')
      setSent(true)
      setForm({ name: '', email: '', phone: '', company: '', need: '' })
    } catch {
      setSendError(true)
    } finally {
      setSending(false)
    }
  }
  const nav = [['Capabilities', '#capabilities'], ['Selected work', '#work'], ['Approach', '#approach'], ['Studio', '#studio']]
  return <div className="site-shell">
    <div className="grain" />
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Arsalan Studio home"><span className="wordmark-symbol">A<span>/</span></span><span className="wordmark-name">Arsalan Studio<small>INTELLIGENT SYSTEMS</small></span></a>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Start a project <ArrowUpRight size={15}/></a></nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero-section page-wrap">
        <div className="hero-kicker"><span className="kicker-line"/> INDEPENDENT AUTOMATION STUDIO <span className="kicker-index">01 — 04</span></div>
        <div className="hero-grid">
          <div className="hero-content">
            <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>Make work<br/>work <em>better.</em></motion.h1>
            <p className="hero-description">We engineer intelligent systems for ambitious businesses — connecting AI, automation and the tools your team already depends on.</p>
            <div className="hero-buttons"><a className="button button-dark" href="#contact">Discuss a project <ArrowUpRight size={17}/></a><a className="under-link" href="#work">Explore selected work <ArrowRight size={16}/></a></div>
            <div className="hero-notes"><span><Check size={14}/> Built around your operations</span><span><Check size={14}/> Human-led, AI-enabled</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract monochrome system architecture artwork">
            <div className="visual-grid"/>
            <div className="visual-ring ring-outer"/><div className="visual-ring ring-inner"/>
            <div className="visual-core"><span>A</span><i/></div>
            <div className="visual-tag tag-top"><span className="tag-dot"/> SYSTEMS / CONNECTED</div>
            <div className="visual-tag tag-bottom">INTELLIGENCE IN MOTION <MoveUpRight size={13}/></div>
            <div className="visual-coordinate">AS / 001<br/>24° 48' N</div>
          </div>
        </div>
        <div className="hero-footer"><span>STRATEGY · ENGINEERING · AUTOMATION</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="marquee-strip"><div>LESS REPETITION <b>✳</b> MORE MOMENTUM <b>✳</b> BETTER SYSTEMS <b>✳</b> HUMAN BY DESIGN <b>✳</b> LESS REPETITION <b>✳</b> MORE MOMENTUM <b>✳</b></div></section>

      <section className="section page-wrap" id="capabilities">
        <div className="section-overline"><span>01 / CAPABILITIES</span><span>WHAT WE ENGINEER</span></div>
        <div className="section-intro"><h2>Good technology.<br/><span>Thoughtfully applied.</span></h2><p>We bring practical AI and connected workflows into the parts of business that need more clarity, consistency and room to grow.</p></div>
        <div className="capability-grid">{services.map((s,i)=><motion.article className="capability-card" key={s.no} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.055}}><div className="capability-meta"><span>{s.no} / SERVICE</span><s.icon size={19}/></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={'Discuss '+s.title}><ArrowUpRight size={18}/></a></motion.article>)}</div>
      </section>

      <section className="work-section" id="work"><div className="page-wrap section">
        <div className="section-overline"><span>02 / SELECTED WORK</span><span>BUILT WITH INTENT</span></div>
        <div className="section-intro"><h2>Systems that<br/><span>do the heavy lifting.</span></h2><p>A selection of internal workflow builds and demonstrations. Each one explores a practical business problem — not a promise of unverified client results.</p></div>
        <div className="work-list">{projects.map((p,i)=><motion.article className="work-row" key={p.no} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="work-art"><div className="work-art-top"><span>Arsalan Studio / LAB</span><span>{p.no}</span></div><div className="architecture"><div className="arch-node">INPUT</div><span/><div className="arch-node arch-main"><Command size={17}/></div><span/><div className="arch-node">OUTPUT</div></div><div className="work-art-bottom">AUTOMATION STUDY <ArrowUpRight size={13}/></div></div><div className="work-copy"><div className="work-tag">{p.tag}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="work-stack">{p.stack}</div><div className="work-status"><span/> {p.status}</div></div><span className="work-arrow"><ArrowUpRight size={22}/></span></motion.article>)}</div>
      </div></section>

      <section className="section page-wrap" id="approach">
        <div className="section-overline"><span>03 / APPROACH</span><span>FROM COMPLEXITY TO CLARITY</span></div>
        <div className="section-intro"><h2>Clarity first.<br/><span>Then engineering.</span></h2><p>Every useful automation starts with understanding the work. We keep the process deliberate, collaborative and measurable.</p></div>
        <div className="process-grid">{process.map(([no,title,desc])=><article className="process-card" key={no}><span className="process-no">{no}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="process-rule"/></article>)}</div>
      </section>

      <section className="studio-section" id="studio"><div className="page-wrap studio-grid"><div className="studio-mark"><span>A</span><i>®</i><div className="studio-cross">+</div></div><div className="studio-copy"><div className="section-overline"><span>04 / THE STUDIO</span><span>INDEPENDENT BY DESIGN</span></div><h2>Make technology<br/>feel <em>useful.</em></h2><p>Arsalan Studio is an independent AI automation studio focused on the details that make systems work in the real world. We combine thoughtful process design with reliable engineering — so technology serves the business, not the other way around.</p><div className="studio-signoff">BUILT WITH INTENT. DESIGNED AROUND PEOPLE.</div></div></div></section>

      <section className="section page-wrap faq-section"><div className="section-overline"><span>GOOD TO KNOW</span><span>ANSWERS, WITHOUT THE NOISE</span></div><div className="faq-layout"><div><h2>Questions.<br/><span>Considered.</span></h2><p>Some useful context before we start a conversation.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setActiveFaq(activeFaq===i?null:i)}><span>{q}</span>{activeFaq===i?<Minus size={17}/>:<Plus size={17}/>}</button>{activeFaq===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="page-wrap contact-layout"><div className="contact-copy"><div className="section-overline"><span>05 / START A CONVERSATION</span><span>YOUR NEXT STEP</span></div><h2>Let's build<br/>something <em>better.</em></h2><p>Tell us what is slowing your business down. We will help you define a practical next step.</p><a className="contact-email" href="mailto:buildwtharsalan@gmail.com"><Mail size={17}/> buildwtharsalan@gmail.com <ArrowUpRight size={15}/></a><a className="contact-email" href="https://wa.me/919296578421" target="_blank" rel="noreferrer"><MessageSquareText size={17}/> WhatsApp: +91 92965 78421 <ArrowUpRight size={15}/></a><span className="contact-note">For project enquiries, email us or message us on WhatsApp.</span></div>
        <form className="enquiry-form" onSubmit={submit}><div className="form-top"><span>PROJECT ENQUIRY</span><span>01 — 04</span></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label><label>Work email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label><label>Phone / WhatsApp<input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91..."/></label><label>Company<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Company name"/></label><label>What would you like to improve?<textarea required rows={3} value={form.need} onChange={e=>setForm({...form,need:e.target.value})} placeholder="Tell us about the process or challenge..."/></label><button className="button button-dark form-button" disabled={sending}>{sending ? 'Sending enquiry…' : 'Send project enquiry'} <ArrowUpRight size={17}/></button>{sent&&<span className="form-feedback">Thank you. Your enquiry has been sent to Arsalan Studio. We will get back to you soon.</span>}{sendError&&<span className="form-feedback">We couldn't send your enquiry. Please try again or contact us on WhatsApp.</span>}<span className="form-footnote">Your enquiry is sent securely to the Arsalan Studio team. Your email address is used only to reply to your request.</span></form>
      </div></section>
    </main>
    <footer className="site-footer page-wrap"><a className="wordmark" href="#top"><span className="wordmark-symbol">A<span>/</span></span><span className="wordmark-name">Arsalan Studio<small>INTELLIGENT SYSTEMS</small></span></a><div className="social-links"><a href="https://wa.me/919296578421" target="_blank" rel="noreferrer" aria-label="WhatsApp">WhatsApp</a><a href="https://www.instagram.com/buildwitharsalan1/" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a><a href="https://www.linkedin.com/in/arsalan-alam-21a445454/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a><a href="https://x.com/Arsalan_A1am" target="_blank" rel="noreferrer" aria-label="X">X</a></div><span>© {new Date().getFullYear()} Arsalan Studio. ALL RIGHTS RESERVED.</span><a href="#top" className="back-top">BACK TO TOP <ArrowUp size={14}/></a></footer>
  </div>
}
export default App
