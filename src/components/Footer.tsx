import { Link } from 'react-router-dom'

// Footer for every inner page. Minimal since 2026-12-09 (Roy): no calls, no
// offers. Same links as the homepage footer.
export default function Footer() {
  return (
    <footer id="footer" className="py-10 px-6 border-t border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div>&copy; {new Date().getFullYear()} UpLevel Automations · Miami, FL</div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-5">
          <a href="https://getnllb.com" className="hover:text-slate-800 transition-colors">
            No Lead Left Behind
          </a>
          <Link to="/blog" className="hover:text-slate-800 transition-colors">
            Blog
          </Link>
          <a href="mailto:roy@uplevelautomations.com" className="hover:text-slate-800 transition-colors">
            Email
          </a>
          <a
            href="https://x.com/Roy_Banwell"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-800 transition-colors"
          >
            X
          </a>
          <Link to="/privacy" className="hover:text-slate-800 transition-colors">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-slate-800 transition-colors">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  )
}
