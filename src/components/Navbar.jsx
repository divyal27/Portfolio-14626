import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Menu, X, Terminal } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(250, 250, 247, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-soft)' : '1px solid transparent',
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20 }}>
          <span style={{
            width: 38, height: 38, borderRadius: 12, background: 'var(--accent-emerald)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
          }}>
            <Terminal size={20} />
          </span>
          divyal<span style={{ color: 'var(--accent-emerald)' }}>.dev</span>
        </a>

        <nav style={{ display: 'none', gap: 32 }} className="nav-desktop">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'none' }} className="nav-cta">
          <a href="#contact" className="btn btn-primary" style={{ padding: '10px 22px', fontSize: 14 }}>
            Hire me
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="nav-toggle"
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-soft)' }}
          className="nav-mobile"
        >
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 20, padding: '24px 24px' }}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="nav-link" style={{ fontSize: 18 }}>
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ justifyContent: 'center' }}>
              Hire me
            </a>
          </div>
        </motion.div>
      )}

      <style>{`
        .nav-link {
          font-weight: 600;
          font-size: 15px;
          color: var(--text-secondary);
          transition: color 0.2s ease;
          position: relative;
        }
        .nav-link:hover { color: var(--accent-emerald-dark); }

        @media (min-width: 900px) {
          .nav-desktop { display: flex !important; }
          .nav-cta { display: block !important; }
          .nav-toggle { display: none !important; }
          .nav-mobile { display: none !important; }
        }
      `}</style>
    </motion.header>
  )
}
