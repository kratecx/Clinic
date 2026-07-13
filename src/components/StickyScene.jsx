export default function StickyScene({ image, alt = '', overlay = 'dark', children }) {
  return (
    <section className={`sticky-scene sticky-scene--${overlay}`}>
      <div className="sticky-scene__bg" aria-hidden={alt ? undefined : true}>
        <img src={image} alt={alt} />
        <div className="sticky-scene__veil" />
      </div>
      <div className="sticky-scene__body">{children}</div>
    </section>
  )
}
