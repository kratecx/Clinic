import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { clinic, conditionGroups } from '../data'

export default function OurServices() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }, [hash])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Symptoms</p>
          <h1>Chiropractic care for the life you want back</h1>
          <p>
            We offer a variety of chiropractic services at our Cheyenne office. Contact us
            today to see how we can help.
          </p>
        </div>
      </section>

      {conditionGroups.map((group) => (
        <section className="section" key={group.id} id={group.id}>
          <div className="container">
            <Reveal>
              <div className="section-head">
                <p className="eyebrow">Conditions</p>
                <h2>{group.title}</h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="service-list">
                {group.items.map((item) => (
                  <article className="service-item" id={item.id} key={item.id}>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.blurb}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--mist">
        <div className="container">
          <Reveal>
            <div className="split split--reverse">
              <div className="split__media">
                <img src={clinic.images.back} alt="Chiropractic care for back pain" />
              </div>
              <div className="split__copy">
                <p className="eyebrow">Special offer</p>
                <h2>Start with a plan built for you</h2>
                <p className="muted">
                  Every visit begins with listening — then a clear exam and a care approach
                  matched to your condition and goals.
                </p>
                <div className="cta-row" style={{ marginTop: '1.5rem' }}>
                  <a className="btn btn--primary" href={clinic.phoneHref}>
                    Schedule Today
                  </a>
                  <Link className="btn btn--ghost-dark" to="/contact">
                    Contact Us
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
