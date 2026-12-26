import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer
      id="contact"
      className="max-w-6xl mx-auto px-6 py-14 flex flex-wrap items-center justify-between gap-4"
    >
      <div>
        <h2 className="d">Contact</h2>
        <p className="text-lg mt-2">{profile.email}</p>
      </div>
      <a className="btn" href={`mailto:${profile.email}`}>
        Send a message
      </a>
    </footer>
  )
}
