import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clinic } from '../data'

export default function ThePractice() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">The Practice</p>
          <h1>Meet Dr. Brian Smith</h1>
          <p>
            Superb chiropractic care with a personal touch and clinical excellence — right
            here in Cheyenne.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="split">
              <div className="split__media">
                <img
                  src={clinic.images.doctor}
                  alt="Dr. Brian Smith and the Cheyenne Family Chiropractic team"
                />
              </div>
              <div className="split__copy">
                <p className="eyebrow">About us</p>
                <h2>Contemporary care designed for your complete satisfaction</h2>
                <p className="muted">
                  At Cheyenne Family Chiropractic, our team is ready to meet with you to
                  discuss your needs and design a program that is right for you. We look
                  forward to meeting you.
                </p>
                <p className="muted">
                  Dr. Brian Smith provides precise spinal care focused on lasting relief —
                  whether you are seeking help for pain, injury recovery, or ongoing wellness.
                </p>
                <div className="cta-row" style={{ marginTop: '1.5rem' }}>
                  <a className="btn btn--primary" href={clinic.phoneHref}>
                    Call {clinic.phone}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Understanding chiropractic</p>
              <h2>How we help you heal</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="prose-wide">
              <div className="prose">
                <h3>Welcome</h3>
                <p className="muted">
                  Chiropractic care uses spinal alignment to alleviate a wide variety of
                  physical ailments, including muscle strain, neck pain, chronic back pain,
                  and more. By adjusting the position of the spinal column to its proper
                  shape, we provide a non-invasive solution for pain relief.
                </p>
                <p className="muted">
                  Many people think chiropractic is only for back pain — but treatment can
                  also help with migraines and headaches, chronic pain, carpal tunnel, injury
                  or muscle strain, and much more.
                </p>
              </div>
              <div className="prose">
                <h3>Training &amp; trust</h3>
                <p className="muted">
                  Chiropractic doctors complete a minimum of four years of schooling at a
                  chiropractic college, generally preceded by undergraduate study in the
                  basic sciences or relevant healthcare experience.
                </p>
                <p className="muted">
                  Students spend thousands of hours in supervised clinical training to learn
                  diagnosis and treatment techniques that help restore the body to its
                  natural, fully functioning state.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container">
          <Reveal>
            <div className="band-cta">
              <p className="eyebrow">Next step</p>
              <h2>Ready to feel better?</h2>
              <p className="muted" style={{ maxWidth: '32rem', margin: '0 auto 1.5rem' }}>
                Schedule a visit and experience care built around your goals.
              </p>
              <div className="cta-row" style={{ justifyContent: 'center' }}>
                <a className="btn btn--primary" href={clinic.phoneHref}>
                  Schedule Today
                </a>
                <Link className="btn btn--ghost" to="/our-services">
                  Explore Services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
