import Reveal from '../components/Reveal'
import { clinic } from '../data'

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Where to find us</h1>
          <p>
            Visit our Cheyenne clinic or call to schedule. We offer flexible hours to meet
            the needs of our patients.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="contact-grid">
              <div className="contact-details">
                <div className="contact-block">
                  <h3>Office</h3>
                  <p>
                    {clinic.name}
                    <br />
                    {clinic.address.street}
                    <br />
                    {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
                  </p>
                </div>

                <div className="contact-block">
                  <h3>Phone</h3>
                  <p>
                    <a href={clinic.phoneHref}>{clinic.phone}</a>
                  </p>
                </div>

                <div className="contact-block">
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                  </p>
                </div>

                <div className="contact-block">
                  <h3>Office hours</h3>
                  <div className="hours-grid">
                    {clinic.hours.map((row) => (
                      <div className="hours-row" key={row.day}>
                        <span>{row.day}</span>
                        <span>{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cta-row">
                  <a className="btn btn--primary" href={clinic.phoneHref}>
                    Call to Schedule
                  </a>
                  <a
                    className="btn btn--ghost-dark"
                    href={clinic.portal}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Patient Portal
                  </a>
                </div>
              </div>

              <div className="map-frame">
                <iframe
                  title="Cheyenne Family Chiropractic on Google Maps"
                  src={clinic.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container">
          <Reveal>
            <div className="band-cta">
              <p className="eyebrow">New patients welcome</p>
              <h2>Get started today</h2>
              <p className="muted" style={{ maxWidth: '32rem', margin: '0 auto 1.5rem' }}>
                Call the office and we&apos;ll help you take the first step toward feeling
                better.
              </p>
              <div className="cta-row" style={{ justifyContent: 'center' }}>
                <a className="btn btn--primary" href={clinic.phoneHref}>
                  {clinic.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
