import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  GraduationCap,
  Handshake,
  Lightbulb,
  Network,
  Rocket,
} from 'lucide-react'
import '../styles/nuage.css'

const supportAreas = [
  {
    icon: <BrainCircuit size={25} />,
    title: 'Product & technical guidance',
    description: 'Work through product direction, technical choices, and the practical steps needed to move an AI/ML solution forward.',
  },
  {
    icon: <Cloud size={25} />,
    title: 'Tools & infrastructure',
    description: 'Explore the development resources and computing options that can help teams build and test their products.',
  },
  {
    icon: <GraduationCap size={25} />,
    title: 'Founder learning',
    description: 'Strengthen skills across product development, entrepreneurship, and the business of emerging technology.',
  },
  {
    icon: <Network size={25} />,
    title: 'Ecosystem connections',
    description: 'Build relationships with founders, mentors, and industry participants working across the innovation ecosystem.',
  },
  {
    icon: <ChartNoAxesCombined size={25} />,
    title: 'Investor readiness',
    description: 'Improve how you explain your product, progress, and opportunity to potential funding partners.',
  },
  {
    icon: <Handshake size={25} />,
    title: 'Validation pathways',
    description: 'Explore ways to test a solution, learn from prospective users, and prepare for real-world adoption.',
  },
]

const founderOutcomes = [
  'A sharper product direction grounded in customer needs',
  'More confidence in technical and business decisions',
  'A stronger story for pilots, partnerships, and funding conversations',
  'Useful connections across the startup and innovation ecosystem',
]

function MathNuage() {
  return (
    <main className="nuage-page">
      <section className="nuage-hero">
        <div className="nuage-hero-grid" aria-hidden="true" />
        <div className="nuage-hero-glow" aria-hidden="true" />
        <div className="nuage-hero-inner">
          <div className="nuage-hero-copy">
            <p className="nuage-eyebrow">VIRTUAL INCUBATION PROGRAM</p>
            <h1>MATH Nuage</h1>
            <p className="nuage-hero-lead">
              A virtual incubation pathway for startups building with artificial intelligence and machine learning.
            </p>
            <p className="nuage-hero-description">
              Find guidance, resources, and ecosystem connections to help turn an ambitious idea into a stronger, more market-ready product.
            </p>
            <a className="button button-primary" href="mailto:info@tgmath.org?subject=MATH%20Nuage%20enquiry">
              Talk to our team <ArrowUpRight size={19} />
            </a>
          </div>
          <div className="nuage-hero-art" aria-hidden="true">
            <div className="nuage-orbit nuage-orbit-one" />
            <div className="nuage-orbit nuage-orbit-two" />
            <div className="nuage-art-core"><BrainCircuit size={60} strokeWidth={1.2} /></div>
            <span className="nuage-art-tag nuage-art-tag-one">IDEA → PRODUCT</span>
            <span className="nuage-art-tag nuage-art-tag-two">AI / ML</span>
          </div>
        </div>
        <div className="nuage-hero-foot"><span /> BUILD · VALIDATE · GROW <span /></div>
      </section>

      <section className="nuage-intro section-wrap">
        <div className="nuage-intro-mark"><Lightbulb size={32} /></div>
        <div>
          <span className="section-kicker">ABOUT THE PROGRAM</span>
          <h2>Support for the next step in your AI journey</h2>
          <p>
            MATH Nuage brings startup support into a virtual setting. It is designed for teams developing AI and machine-learning solutions who are looking for practical direction as they strengthen their product and plan for growth.
          </p>
        </div>
      </section>

      <section className="nuage-support-section">
        <div className="section-wrap">
          <div className="section-heading">
            <span className="section-kicker">WHAT YOU CAN EXPLORE</span>
            <h2>Build with the right support around you</h2>
            <p>Explore focused support for the product, people, and partnerships behind an ambitious startup.</p>
          </div>
          <div className="nuage-support-grid">
            {supportAreas.map((area) => (
              <article className="nuage-support-card" key={area.title}>
                <div className="nuage-card-icon">{area.icon}</div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nuage-outcomes">
        <div className="section-wrap nuage-outcomes-grid">
          <div className="nuage-outcomes-copy">
            <span className="section-kicker">MOVE FORWARD WITH CLARITY</span>
            <h2>Turn momentum into meaningful progress</h2>
            <p>
              Every startup has a different path. Nuage is a place to explore the guidance and connections that can help you make your next move with greater confidence.
            </p>
          </div>
          <ul className="nuage-outcome-list">
            {founderOutcomes.map((outcome) => (
              <li key={outcome}><span><ArrowUpRight size={17} /></span>{outcome}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="nuage-fit-section section-wrap">
        <div className="nuage-fit-visual" aria-hidden="true">
          <div className="nuage-fit-ring"><Rocket size={48} strokeWidth={1.3} /></div>
          <span className="nuage-fit-chip">STARTUP<br />GROWTH</span>
        </div>
        <div className="nuage-fit-copy">
          <span className="section-kicker">WHO IT’S FOR</span>
          <h2>For founders solving real problems with AI</h2>
          <p>
            MATH Nuage is intended for startup teams building technology-led products, especially those applying AI or machine learning to a meaningful challenge.
          </p>
          <ul>
            <li>Teams with a clear problem they want to solve</li>
            <li>Founders developing a scalable product or service</li>
            <li>Startups ready to learn, test, and improve their approach</li>
          </ul>
        </div>
      </section>

      <section className="nuage-contact">
        <div className="nuage-contact-inner">
          <div>
            <span className="section-kicker">YOUR NEXT STEP</span>
            <h2>Let’s explore what’s possible.</h2>
            <p>Tell us what you’re building and what kind of support you’re looking for.</p>
          </div>
          <a className="button button-light" href="mailto:info@tgmath.org?subject=MATH%20Nuage%20enquiry">
            Contact TG MATH <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
    </main>
  )
}

export default MathNuage