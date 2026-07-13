import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clinic, conditions, testimonials } from '../data'

export default function Home() {
  const featured = conditions.slice(0, 4)

  return (
    <div className="page-over-fixed">
      <section className="scroll-hero">
        <div className="container">
          <div className="scroll-hero__inner">
            <p className="hero__eyebrow">Cheyenne, Wyoming</p>
            <h1 className="hero__brand">
              Cheyenne Family
              <span>Chiropractic</span>
            </h1>
            <p className="hero__headline">Results you deserve.</p>
            <p className="hero__support">
              Precise, personal care with Dr. Brian Smith — clinical excellence for lasting
              relief and everyday wellness.
            </p>
            <div className="cta-row hero__cta">
              <a className="btn btn--primary" href={clinic.phoneHref}>
                Schedule Today
              </a>
              <Link className="btn btn--ghost" to="/contact">
                Find Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-panel">
        <div className="container">
          <Reveal>
            <div className="split">
              <div className="split__media">
                <img
                  src={clinic.images.doctor}
                  alt="Dr. Brian Smith and staff at Cheyenne Family Chiropractic"
                />
              </div>
              <div className="split__copy">
                <p className="eyebrow">The Practice</p>
                <h2>Care with a personal touch and clinical excellence</h2>
                <p className="muted">
                  Dr. Brian Smith provides superb chiropractic care in Cheyenne —
                  contemporary treatment designed around your needs, your comfort, and your
                  long-term health.
                </p>
                <div className="cta-row" style={{ marginTop: '1.5rem' }}>
                  <Link className="btn btn--ghost-dark" to="/the-practice">
                    Meet the Doctor
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="scroll-gap" aria-hidden="true" />

      <section className="scroll-panel scroll-panel--glass">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Our Services</p>
              <h2>Conditions we treat</h2>
              <p className="muted">
                From spinal pain to injury recovery, we help restore function so you can get
                back to living fully.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="condition-grid">
              {featured.map((item) => (
                <Link
                  key={item.id}
                  to={`/our-services#${item.id}`}
                  className="condition-tile"
                >
                  <img src={item.image} alt="" />
                  <span className="condition-tile__label">{item.title}</span>
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div className="cta-row" style={{ marginTop: '2rem' }}>
              <Link className="btn btn--ghost-dark" to="/our-services">
                View All Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="scroll-gap" aria-hidden="true" />

      <section className="scroll-panel scroll-panel--charcoal">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Testimonials</p>
              <h2>A chiropractic team you can trust</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <article className="testimonial" key={item.title}>
                  <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                  <cite>{item.title}</cite>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="scroll-gap scroll-gap--sm" aria-hidden="true" />

      <section className="scroll-panel">
        <div className="container">
          <Reveal>
            <div className="band-cta">
              <p className="eyebrow">Ready to begin</p>
              <h2>Get the care you deserve</h2>
              <p className="muted" style={{ maxWidth: '32rem', margin: '0 auto 1.5rem' }}>
                Call our Cheyenne office or visit us at Stillwater Avenue. New patients are
                always welcome.
              </p>
              <div className="cta-row" style={{ justifyContent: 'center' }}>
                <a className="btn btn--primary" href={clinic.phoneHref}>
                  {clinic.phone}
                </a>
                <Link className="btn btn--ghost-dark" to="/contact">
                  Contact &amp; Hours
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
