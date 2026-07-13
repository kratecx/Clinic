import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { clinic, navigation } from '../data'

function NavItemLink({ item, onNavigate, className = '' }) {
  if (item.external || item.href) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {item.label}
      </a>
    )
  }

  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      className={({ isActive }) => `${className}${isActive ? ' active' : ''}`.trim()}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  )
}

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false)
  const [activeGroup, setActiveGroup] = useState(0)
  const ref = useRef(null)
  const hasGroups = item.children?.some((child) => child.type === 'group')

  useEffect(() => {
    const onDoc = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDoc)
    return () => document.removeEventListener('pointerdown', onDoc)
  }, [])

  return (
    <div
      className={`nav-item${open ? ' is-open' : ''}`}
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="nav-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
      </button>
      <div className={`nav-dropdown${hasGroups ? ' nav-dropdown--mega' : ''}`} hidden={!open}>
        {hasGroups ? (
          <div className="nav-mega">
            <div className="nav-mega__groups" role="tablist">
              {item.children.map((group, index) => (
                <button
                  key={group.label}
                  type="button"
                  role="tab"
                  className={`nav-mega__tab${activeGroup === index ? ' active' : ''}`}
                  aria-selected={activeGroup === index}
                  onMouseEnter={() => setActiveGroup(index)}
                  onFocus={() => setActiveGroup(index)}
                >
                  {group.label}
                </button>
              ))}
            </div>
            <div className="nav-mega__panel">
              {item.children[activeGroup]?.children?.map((child) => (
                <NavItemLink
                  key={child.label}
                  item={child}
                  className="nav-dropdown__link"
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </div>
          </div>
        ) : (
          item.children.map((child) => (
            <NavItemLink
              key={child.label}
              item={child}
              className="nav-dropdown__link"
              onNavigate={() => setOpen(false)}
            />
          ))
        )}
      </div>
    </div>
  )
}

function MobileBranch({ item, onNavigate }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  if (item.type === 'link') {
    return <NavItemLink item={item} className="nav-mobile__link" onNavigate={onNavigate} />
  }

  return (
    <div className={`nav-mobile__branch${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="nav-mobile__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div id={panelId} className="nav-mobile__panel" hidden={!open}>
        {item.children.map((child) =>
          child.type === 'group' ? (
            <div className="nav-mobile__group" key={child.label}>
              <p className="nav-mobile__group-label">{child.label}</p>
              {child.children.map((link) => (
                <NavItemLink
                  key={link.label}
                  item={link}
                  className="nav-mobile__sublink"
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          ) : (
            <NavItemLink
              key={child.label}
              item={child}
              className="nav-mobile__sublink"
              onNavigate={onNavigate}
            />
          ),
        )}
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 1040px)').matches) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" onClick={close}>
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__text">
              Cheyenne Family
              <span>Chiropractic</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {navigation.map((item) =>
              item.type === 'dropdown' ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <NavItemLink
                  key={item.label}
                  item={item}
                  className="nav-link"
                />
              ),
            )}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={clinic.phoneHref}>
              {clinic.phone}
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <nav
        className={`nav-mobile${open ? ' open' : ''}`}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        {navigation.map((item) => (
          <MobileBranch key={item.label} item={item} onNavigate={close} />
        ))}
        <a className="nav-mobile__phone" href={clinic.phoneHref} onClick={close}>
          {clinic.phone}
        </a>
      </nav>
    </>
  )
}
