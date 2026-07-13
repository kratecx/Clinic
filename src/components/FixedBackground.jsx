import { clinic } from '../data'

export default function FixedBackground() {
  return (
    <div className="fixed-bg" aria-hidden="true">
      <div className="fixed-bg__media">
        <img src={clinic.images.heroPoster} alt="" />
      </div>
      <div className="fixed-bg__orbs">
        <span className="fixed-bg__orb fixed-bg__orb--one" />
        <span className="fixed-bg__orb fixed-bg__orb--two" />
        <span className="fixed-bg__orb fixed-bg__orb--three" />
      </div>
      <div className="fixed-bg__veil" />
      <div className="fixed-bg__grain" />
    </div>
  )
}
