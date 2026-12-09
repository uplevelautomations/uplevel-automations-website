import { Link } from 'react-router-dom'
import Logo from './Logo'

// Top bar for every inner page. Minimal since 2026-12-09 (Roy): no calls and no
// tools. Points to No Lead Left Behind only.
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f7f2e9]/85 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-slate-900 inline-flex items-center" aria-label="UpLevel Automations">
          <Logo size={30} />
        </Link>
        <div className="flex items-center gap-6 text-sm">
          <Link to="/blog" className="text-slate-600 hover:text-slate-900 transition-colors">
            Blog
          </Link>
          <a href="https://getnllb.com" className="text-slate-900 font-medium hover:underline underline-offset-4">
            No Lead Left Behind
          </a>
        </div>
      </div>
    </nav>
  )
}
