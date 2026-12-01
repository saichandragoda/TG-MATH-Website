import { UserRound } from 'lucide-react'
import directors from '../data/directors'
import '../styles/people-pages.css'

function BoardOfDirectorsPage() {
  return (
    <main className="people-page board-page">
      <section className="people-hero">
        <div className="people-hero-grid" aria-hidden="true" />
        <div className="people-hero-copy">
          <p className="people-eyebrow">ABOUT TG MATH</p>
          <h1>Board of Directors</h1>
          <p>Meet the board guiding the direction and governance of TG MATH.</p>
        </div>
      </section>

      <section className="people-content section-wrap">
        <div className="section-heading">
          <span className="section-kicker">LEADERSHIP</span>
          <h2>Board of Directors</h2>
        </div>
        <div className="director-grid">
          {directors.map((director) => (
            <article className="director-card" key={director.designation}>
              <div className="director-photo">
                {director.photo ? (
                  <img src={director.photo} alt={director.name || director.designation} />
                ) : (
                  <div className="director-photo-placeholder" role="img" aria-label={`Photograph to be provided for ${director.designation}`}>
                    <UserRound size={52} strokeWidth={1.15} aria-hidden="true" />
                    <span>Photograph to be added</span>
                  </div>
                )}
              </div>
              <div className="director-info">
                <h3>{director.name || 'Name to be provided'}</h3>
                <p>{director.designation}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default BoardOfDirectorsPage
