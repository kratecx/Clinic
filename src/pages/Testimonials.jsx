import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clinic, testimonials } from '../data'

export default function Testimonials() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Testimonials</h1>
          <p>
            In our practice, you will discover contemporary chiropractic care designed for
            your complete satisfaction.
          </p>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container">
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

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="band-cta">
              <h2>Share your experience</h2>
              <p className="muted" style={{ maxWidth: '32rem', margin: '0 auto 1.5rem' }}>
                Your feedback helps other families in Cheyenne find the care they need.
              </p>
              <div className="cta-row" style={{ justifyContent: 'center' }}>
                <Link className="btn btn--primary" to="/review-us">
                  Review Us
                </Link>
                <a className="btn btn--ghost-dark" href={clinic.phoneHref}>
                  Call {clinic.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
