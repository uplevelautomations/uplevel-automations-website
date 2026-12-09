// Homepage. Since 2026-12-09 (Roy): a minimal page for people who click through
// from his email. No offers and no calls. The only thing it points to is
// No Lead Left Behind (getnllb.com). Styles live in src/home/home.css, scoped
// under .vc; the page uses the light "clay" theme.
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import './home/home.css'
import Logo from './components/Logo'
import { Arrow } from './home/parts'

const NLLB_URL = 'https://getnllb.com'
const d = (n: number) => ({ '--d': n }) as CSSProperties

export default function App() {
  return (
    <div className="vc vc--light vc--clay">
      <div className="vc-ambient" aria-hidden="true" />
      <div className="vc-glow" style={{ top: -260, right: -200 }} aria-hidden="true" />

      <header className="vc-nav">
        <div className="vc-wrap vc-nav__in">
          <Link to="/" className="vc-brand" aria-label="UpLevel Automations">
            <Logo size={30} />
          </Link>
          <nav className="vc-nav__links" aria-label="Site">
            <a href={NLLB_URL} className="vc-btn vc-btn--ghost vc-btn--sm">
              No Lead Left Behind
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="vc-hero">
          <div className="vc-wrap vc-about">
            <figure className="vc-portrait vc-rise" style={d(0)}>
              <img src="/roy-headshot.png" alt="Roy Banwell" width={606} height={738} />
              <figcaption className="vc-mono">
                Roy Banwell <span>· founder</span>
              </figcaption>
            </figure>
            <div>
              <h1 className="vc-h vc-rise" style={d(1)}>
                AI automations for <em>cleaning businesses.</em>
              </h1>
              <p className="vc-hero__sub vc-rise" style={d(2)}>
                I’m Roy Banwell. I co-own Catalina Cleaning, a home cleaning company in Miami, where I built AI
                systems to answer leads, follow up with customers and keep the schedule straight.
              </p>
              <p className="vc-hero__sub vc-rise" style={d(3)}>
                Today I’m focused on one of them, built as a product for other cleaning companies.
              </p>

              <div className="vc-rise" style={{ ...d(4), marginTop: 32 }}>
                <p className="vc-label">What I’m building now</p>
                <h2 className="vc-h vc-h2" style={{ marginTop: 8 }}>
                  No Lead Left Behind
                </h2>
                <p style={{ marginTop: 12 }}>
                  For cleaning companies that pay for leads: every lead followed up by text from your own number
                  until they book, say no or opt out.
                </p>
                <a href={NLLB_URL} className="vc-btn vc-btn--ghost" style={{ marginTop: 16 }}>
                  Visit getnllb.com <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="vc-wrap">
          <footer className="vc-foot" id="footer">
            <span>© {new Date().getFullYear()} UpLevel Automations · Miami, FL</span>
            <nav aria-label="Footer">
              <a href={NLLB_URL}>No Lead Left Behind</a>
              <Link to="/blog">Blog</Link>
              <a href="mailto:roy@uplevelautomations.com">Email</a>
              <a href="https://x.com/Roy_Banwell" target="_blank" rel="noopener noreferrer">
                X
              </a>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
            </nav>
          </footer>
        </div>
      </main>
    </div>
  )
}
