import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import {
  ArrowUpRight, ChevronDown, Target, Lightbulb, Menu, X,
  Cpu, Network, Rocket, Handshake, Layers3
} from 'lucide-react'
import MathNuage from './Pages/MathNuagePage'
import BoardOfDirectorsPage from './Pages/BoardOfDirectorsPage'
import CareersPage from './Pages/CareersPage'
import { brandLogos, footerTagline, siteContact } from './data/siteContent'
import './styles/home.css'

const navItems = [
  { label: 'About us', items: [{ label: 'Board of Directors', href: '/board-of-directors' }] },
  { label: 'Programs', items: [{ label: 'MATH Nuage', href: '/math-nuage' }] },
  { label: 'Platforms', items: [{ label: 'AI Career Finder' }, { label: 'CaseLab' }] },
  { label: 'Resources', href: '#resources' },
  { label: 'Events', href: '#events' },
  { label: 'Co-working Space', href: '#workspace' },
  { label: 'TG MATH Careers', href: '/careers' },
]

function BrandLogo({ kind }: { kind: 'government' | 'math' }) {
  const [unavailable, setUnavailable] = useState(false)
  const logo = brandLogos[kind]

  if (unavailable) {
    return <span className={`brand-logo-fallback brand-logo-fallback-${kind}`} role="img" aria-label={`${logo.alt} logo placeholder`}>{logo.label}</span>
  }

  return (
    <img
      className={`brand-logo brand-logo-${kind}`}
      src={logo.src}
      alt={logo.alt}
      onError={() => setUnavailable(true)}
    />
  )
}

function NavDropdown({
  label,
  items,
  open,
  onToggle,
  onNavigate,
}: {
  label: string
  items: { label: string; href?: string }[]
  open: boolean
  onToggle: () => void
  onNavigate: () => void
}) {
  return (
    <div className={`nav-dropdown ${open ? 'is-open' : ''}`}>
      <button className="nav-dropdown-trigger" type="button" aria-expanded={open} onClick={onToggle}>
        {label}<ChevronDown size={15} strokeWidth={1.8} />
      </button>
      {open && (
        <div className="nav-dropdown-menu">
          {items.map((item) => item.href ? (
            <Link key={item.label} to={item.href} onClick={onNavigate}>{item.label}</Link>
          ) : (
            <span className="nav-dropdown-option" key={item.label}>{item.label}</span>
          ))}
        </div>
      )}
    </div>
  )
}

function GovernmentBrand() {
  return (
    <span className="government-logos" aria-label="Government of Telangana, Department of Planning, and Department of Science and Technology">
      <BrandLogo kind="government" />
    </span>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="government-brand" to="/#top" aria-label="Government branding">
          <GovernmentBrand />
        </Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => item.items ? (
            <NavDropdown
              key={item.label}
              label={item.label}
              items={item.items}
              open={openDropdown === item.label}
              onToggle={() => setOpenDropdown((current) => current === item.label ? null : item.label)}
              onNavigate={() => { setOpenDropdown(null); setMenuOpen(false) }}
            />
          ) : (
            <Link key={item.label} to={item.href ?? '/'} onClick={() => { setOpenDropdown(null); setMenuOpen(false) }}>{item.label}</Link>
          ))}
        </nav>
        <Link className="math-brand" to="/#top" aria-label="TG MATH home">
          <BrandLogo kind="math" />
        </Link>
        <button className="mobile-menu" onClick={() => { setMenuOpen((open) => !open); setOpenDropdown(null) }} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="circuit-art" aria-hidden="true">
        <div className="chip"><Cpu size={76} strokeWidth={1.15} /><span>AI</span></div>
        {Array.from({ length: 18 }, (_, i) => <i className={`circuit circuit-${i + 1}`} key={i} />)}
      </div>
      <div className="hero-content">
        <p className="eyebrow">TELANGANA'S AI INNOVATION ECOSYSTEM</p>
        <h1>Unleashing Intelligence<br />Unveiling Tomorrow</h1>
        <p className="hero-subtitle">Machine Learning and Artificial Intelligence Technology Hub (MATH)</p>
        <p className="hero-description">An AI Centre of Excellence helping startups, researchers, industry, and public partners turn machine-learning ideas into useful solutions.</p>
        <a className="button button-primary" href="#about">Know More <ArrowUpRight size={20} /></a>
      </div>
      <div className="hero-bottom-label"><span /> AI EVERYWHERE <span /></div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section section-wrap" id="about">
      <div className="section-heading">
        <span className="section-kicker">WHO WE ARE</span>
        <h2>The Cradle of AI/ML Brilliance</h2>
        <p>Building the next generation of AI innovation from Telangana to the world.</p>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          <p>MATH (Machine Learning and Artificial Intelligence Technology Hub) is an AI Centre of Excellence focused on nurturing AI-first startups and helping accelerate the use of AI across sectors.</p>
          <p>Working with public institutions, academia, industry, and innovators, TG MATH helps connect emerging ideas with the guidance, technology, and partnerships needed to develop practical solutions.</p>
          <div className="supporting-brands">
            <GovernmentBrand />
            <BrandLogo kind="math" />
          </div>
          <a className="button button-primary button-small" href="#contact">Contact Us <ArrowUpRight size={16} /></a>
        </div>
        <div className="about-visual" role="img" aria-label="Abstract artificial intelligence interface illustration">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core"><Cpu size={60} strokeWidth={1.1} /><span>AI</span></div>
          <div className="visual-panel panel-left"><Network size={22} /><span>Connected intelligence</span></div>
          <div className="visual-panel panel-right"><Layers3 size={22} /><span>Applied innovation</span></div>
          <div className="visual-caption">INTELLIGENCE · INNOVATION · IMPACT</div>
        </div>
      </div>
    </section>
  )
}

function MissionVision() {
  return (
    <section className="mission-section" id="mission">
      <div className="section-wrap">
        <div className="section-heading">
          <span className="section-kicker">OUR PURPOSE</span>
          <h2>Mission &amp; Vision</h2>
        </div>
        <div className="mission-cards">
          <article className="mission-card">
            <div className="card-icon"><Target size={32} strokeWidth={1.8} /></div>
            <h3>Our Mission</h3>
            <p>To foster cutting-edge AI innovation and empower startups to develop impactful solutions across sectors. We aim to nurture talent, accelerate AI adoption, and enable meaningful job creation within the AI ecosystem.</p>
          </article>
          <article className="mission-card">
            <div className="card-icon"><Lightbulb size={32} strokeWidth={1.8} /></div>
            <h3>Our Vision</h3>
            <p>“AI Everywhere.” To strengthen India's position in the global AI landscape through research, innovation, collaboration, and world-class infrastructure that makes AI accessible and useful for all.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

function VisionStory() {
  return (
    <section className="vision-story-section">
      <div className="vision-story-inner">
        <div className="vision-story-art" role="img" aria-label="Abstract illustration representing connected AI innovation">
          <div className="story-grid" />
          <div className="story-node story-node-center"><Cpu size={48} /></div>
          <div className="story-node story-node-one"><Network size={20} /></div>
          <div className="story-node story-node-two"><Layers3 size={20} /></div>
          <span className="story-line story-line-one" />
          <span className="story-line story-line-two" />
          <span className="story-caption">IDEAS · PEOPLE · POSSIBILITY</span>
        </div>
        <div className="vision-story-copy">
          <span className="section-kicker">CONNECTING IDEAS TO OPPORTUNITY</span>
          <h2>Make room for the next generation of intelligence</h2>
          <p>
            AI progress grows through shared effort. TG MATH brings founders, researchers, public institutions, and industry closer together so promising ideas can be explored, strengthened, and applied to real challenges.
          </p>
          <p>
            By connecting talent, technical knowledge, and practical partnerships, the Centre helps build a stronger foundation for responsible AI innovation.
          </p>
          <a className="button button-primary button-small" href="#contact">Connect with TG MATH <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

const focusAreas = [
  { icon: <Lightbulb size={25} />, title: 'Innovation catalyst', text: 'Help AI/ML teams explore real problems, test new ideas, and learn from research and technology expertise.' },
  { icon: <Rocket size={25} />, title: 'Startup enablement', text: 'Support founders as they refine products, strengthen execution, and prepare for their next stage of growth.' },
  { icon: <Layers3 size={25} />, title: 'Technical foundations', text: 'Connect teams with technical guidance and infrastructure options relevant to their product needs.' },
  { icon: <ArrowUpRight size={25} />, title: 'Market pathways', text: 'Encourage validation, pilot conversations, and practical routes from product development to adoption.' },
  { icon: <Handshake size={25} />, title: 'Ecosystem connections', text: 'Bring founders, industry, academia, public institutions, and investors into closer collaboration.' },
]

function FocusAreas() {
  return (
    <section className="focus-section section-wrap" id="why-math">
      <div className="section-heading">
        <span className="section-kicker">WHY TG MATH</span>
        <h2>A connected path from idea to impact</h2>
        <p>Discover the people, expertise, and ecosystem connections that can help move AI innovation forward.</p>
      </div>
      <div className="focus-grid">
        {focusAreas.map((area) => (
          <article className="focus-card" key={area.title}>
            <div className="focus-icon">{area.icon}</div>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
            <a href="#contact" aria-label={`Learn more about ${area.title}`}><ArrowUpRight size={18} /></a>
          </article>
        ))}
      </div>
    </section>
  )
}

const innovationStages = [
  { icon: <Lightbulb size={27} />, title: 'Discover', text: 'Identify meaningful challenges where data and intelligent systems can make a difference.' },
  { icon: <Cpu size={27} />, title: 'Develop', text: 'Shape and test AI/ML products with practical technical direction and development resources.' },
  { icon: <Network size={27} />, title: 'Collaborate', text: 'Work across startup, research, industry, and public-sector communities to strengthen solutions.' },
  { icon: <Rocket size={27} />, title: 'Grow', text: 'Prepare solutions for pilots, partnerships, and responsible adoption at greater scale.' },
]

function InnovationPathways() {
  return (
    <section className="pathways-section">
      <div className="section-wrap">
        <div className="section-heading">
          <span className="section-kicker">FROM POSSIBILITY TO PROGRESS</span>
          <h2>Move AI ideas into the real world</h2>
          <p>Support can meet teams at different points in their innovation journey.</p>
        </div>
        <div className="pathway-grid">
          {innovationStages.map((stage, index) => (
            <article className="pathway-card" key={stage.title}>
              <span className="pathway-number">0{index + 1}</span>
              <div className="pathway-icon">{stage.icon}</div>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const ecosystemGroups = [
  'Startups & founders',
  'Industry & enterprises',
  'Research & academia',
  'Government & public institutions',
  'Technology & infrastructure',
  'Mentors & investors',
]

function EcosystemSection() {
  return (
    <section className="ecosystem-section section-wrap">
      <div className="section-heading">
        <span className="section-kicker">A STRONGER AI ECOSYSTEM</span>
        <h2>Better outcomes happen together</h2>
        <p>TG MATH works across a broad network of contributors to create more opportunities for useful, responsible AI innovation.</p>
      </div>
      <div className="ecosystem-groups">
        {ecosystemGroups.map((group, index) => (
          <div className="ecosystem-group" key={group}>
            <span className="ecosystem-group-number">0{index + 1}</span>
            <span>{group}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

const faqItems = [
  {
    question: 'What is TG MATH?',
    answer: 'TG MATH is an AI Centre of Excellence focused on machine learning, startup enablement, collaboration, and practical AI adoption.',
  },
  {
    question: 'Who can connect with the Centre?',
    answer: 'AI/ML startups, researchers, industry teams, and public or academic institutions can reach out to explore collaboration. The right next step depends on the team and its goals.',
  },
  {
    question: 'What kinds of support can startups explore?',
    answer: 'Depending on the opportunity, support may include mentorship, product and technical guidance, learning resources, ecosystem introductions, or access to relevant infrastructure.',
  },
  {
    question: 'Does TG MATH offer technical infrastructure?',
    answer: 'Technical resources may be available through relevant programs and partnerships. Contact the team to discuss current availability and your project requirements.',
  },
  {
    question: 'How do I learn about current programs?',
    answer: 'Use the Programs menu to visit the MATH Nuage page, or contact TG MATH to ask about current opportunities and eligibility.',
  },
  {
    question: 'What is MATH Nuage?',
    answer: 'MATH Nuage is a virtual incubation program for startups building with AI and machine learning.',
  },
  {
    question: 'Does joining guarantee funding?',
    answer: 'No funding outcome is guaranteed. Teams can ask about investor-readiness support and relevant ecosystem connections available through current programs.',
  },
  {
    question: 'How can I get in touch?',
    answer: 'Send a note to info@tgmath.org with a short introduction to your team, your solution, and the kind of support or collaboration you are exploring.',
  },
]

function FAQSection() {
  return (
    <section className="faq-section">
      <div className="section-wrap faq-layout">
        <div className="faq-intro">
          <span className="section-kicker">COMMON QUESTIONS</span>
          <h2>What would you like to know?</h2>
          <p>Find a starting point for understanding the Centre, its programs, and ways to connect.</p>
          <a className="faq-contact-link" href={`mailto:${siteContact.generalEmail}`}>Ask us a question <ArrowUpRight size={17} /></a>
        </div>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>{item.question}<ChevronDown size={18} /></summary>
              <p>{item.answer}</p>
              {index === 4 && <Link to="/math-nuage">Explore MATH Nuage <ArrowUpRight size={15} /></Link>}
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div>
          <span className="section-kicker">JOIN THE AI INNOVATION ECOSYSTEM</span>
          <h2>Build what comes next.</h2>
          <p>Connect with TG MATH to explore startup support, research collaboration, and practical AI opportunities.</p>
        </div>
        <a className="button button-light" href={`mailto:${siteContact.generalEmail}`}>Get in Touch <ArrowUpRight size={19} /></a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <BrandLogo kind="math" />
        <p>{footerTagline}</p>
        <span>© {new Date().getFullYear()} TG MATH AI Centre of Excellence. All rights reserved.</span>
      </div>
    </footer>
  )
}

function RouteScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <MissionVision />
      <VisionStory />
      <FocusAreas />
      <InnovationPathways />
      <EcosystemSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <RouteScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/math-nuage" element={<MathNuage />} />
        <Route path="/board-of-directors" element={<BoardOfDirectorsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  )
}
