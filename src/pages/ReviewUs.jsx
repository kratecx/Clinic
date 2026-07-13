import Reveal from '../components/Reveal'
import { clinic } from '../data'

const reviewLinks = [
  {
    label: 'Google',
    href: 'https://www.google.com/search?q=Cheyenne+Family+Chiropractic+reviews',
  },
  {
    label: 'Facebook',
    href: clinic.social.facebook,
  },
]

export default function ReviewUs() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Review Us</p>
          <h1>We&apos;d love to hear from you</h1>
          <p>
            If Dr. Smith and our team made a difference in your care, please consider leaving
            a review for other families in Cheyenne.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="band-cta">
              <h2>Leave a review</h2>
              <p className="muted" style={{ maxWidth: '32rem', margin: '0 auto 1.5rem' }}>
                Choose a platform below and share your experience.
              </p>
              <div className="cta-row" style={{ justifyContent: 'center' }}>
                {reviewLinks.map((link) => (
                  <a
                    key={link.label}
                    className="btn btn--primary"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Review on {link.label}
                  </a>
                ))}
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
