import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clinic } from '../data'

export default function OfficeTour() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Office tour</h1>
          <p>
            A welcoming Cheyenne clinic built for comfort — from your first cup of coffee to
            your personalized care plan.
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
                  alt="Inside Cheyenne Family Chiropractic"
                />
              </div>
              <div className="split__copy">
                <p className="eyebrow">What to expect</p>
                <h2>Comfortable care in a calm setting</h2>
                <p className="muted">
                  Our office is designed to help you relax before your visit. Settle in,
                  complete any paperwork, and meet with Dr. Brian Smith to discuss your
                  condition and goals.
                </p>
                <p className="muted">
                  When imaging is needed, we guide you through every step so you always know
                  what comes next.
                </p>
                <div className="cta-row" style={{ marginTop: '1.5rem' }}>
                  <Link className="btn btn--primary" to="/contact">
                    Visit Us
                  </Link>
                  <Link className="btn btn--ghost-dark" to="/the-practice">
                    Meet the Doctor
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
