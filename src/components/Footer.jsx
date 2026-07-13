import { Link } from 'react-router-dom'
import { clinic, footerLinks } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">{clinic.name}</p>
            <p>
              {clinic.address.street}
              <br />
              {clinic.address.city}, {clinic.address.state} {clinic.address.zip}
            </p>
            <p>
              <a href={clinic.phoneHref}>{clinic.phone}</a>
            </p>
            <div className="social-row">
              <a
                href={clinic.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                Fb
              </a>
              <a
                href={clinic.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                X
              </a>
              <a
                href={clinic.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                Yt
              </a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4>Patients</h4>
            <div className="footer-links">
              <a href={clinic.phoneHref}>Call to schedule</a>
              <a href={clinic.portal} target="_blank" rel="noopener noreferrer">
                Patient Portal
              </a>
              <a href={clinic.blog} target="_blank" rel="noopener noreferrer">
                Blog
              </a>
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            Copyright © {new Date().getFullYear()} {clinic.name}
          </span>
          <span>Serving Cheyenne, Wyoming</span>
        </div>
      </div>
    </footer>
  )
}
