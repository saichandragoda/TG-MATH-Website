import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import careerOpenings from '../data/careerOpenings'
import { siteContact } from '../data/siteContent'
import '../styles/people-pages.css'

function CareersPage() {
  const openPositions = careerOpenings.filter((opening) => opening.isOpen)

  return (
    <main className="people-page careers-page">
      <section className="people-hero">
        <div className="people-hero-grid" aria-hidden="true" />
        <div className="people-hero-copy">
          <p className="people-eyebrow">CAREERS AT TG MATH</p>
          <h1>Build what comes next.</h1>
          <p>Explore opportunities to contribute to AI innovation and its impact across Telangana.</p>
        </div>
      </section>

      <section className="people-content section-wrap">
        <div className="section-heading">
          <span className="section-kicker">OPPORTUNITIES</span>
          <h2>Current openings</h2>
          <p>Find role information and job descriptions for opportunities with TG MATH.</p>
        </div>

        {openPositions.length > 0 ? (
          <div className="career-list">
            {openPositions.map((opening) => (
              <article className="career-card" key={opening.id}>
                <div className="career-card-heading">
                  <div className="career-icon"><BriefcaseBusiness size={24} /></div>
                  <div>
                    <span className="career-kicker">TG MATH CAREER</span>
                    <h3>{opening.title}</h3>
                  </div>
                </div>
                <p className="career-description">{opening.description}</p>
                <div className="career-location"><MapPin size={17} />{opening.location}</div>
                <p className="career-details">{opening.details}</p>
                <div className="career-card-actions">
                  {opening.jdPdf && (
                    <a className="career-jd-link" href={opening.jdPdf} target="_blank" rel="noreferrer">
                      View job description (PDF) <ArrowUpRight size={17} />
                    </a>
                  )}
                  <p className="career-resume">
                    If your profile is suitable for this role, please share your resume at{' '}
                    <a href={`mailto:${siteContact.careersEmail}`}>{siteContact.careersEmail}</a>.
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="career-empty">
            <BriefcaseBusiness size={27} strokeWidth={1.5} />
            <h3>No open positions right now</h3>
            <p>Please check back for future opportunities with TG MATH.</p>
            <p className="career-empty-resume">
              For future opportunities, share your resume at{' '}
              <a href={`mailto:${siteContact.careersEmail}`}>{siteContact.careersEmail}</a>.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}

export default CareersPage
