import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Github, Linkedin, Globe, Send } from 'lucide-react'

const links = [
  { icon: <Mail size={20} />, label: 'Email', value: 'divyal0612@gmail.com', href: 'mailto:divyal0612@gmail.com' },
  { icon: <Github size={20} />, label: 'GitHub', value: 'github.com/divyal27', href: 'https://github.com/divyal27' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'divyal-padalkar', href: 'https://linkedin.com/in/divyal-padalkar' },
  { icon: <Globe size={20} />, label: 'Portfolio', value: 'portfolio-vercel-divyal-s.vercel.app', href: 'https://portfolio-vercel-divyal-s.vercel.app' },
]

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-soft)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}
        >
          <span className="section-tag" style={{ display: 'block', textAlign: 'center' }}>get_in_touch()</span>
          <h2 className="section-title">Let's build something reliable.</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 17, marginBottom: 48 }}>
            I'm actively looking for SRE, DevOps, and DevSecOps roles. If you're building
            platform teams or need someone who cares deeply about reliability, automation, and
            clean infrastructure — let's talk.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 40 }} className="contact-grid">
            {links.map((l, i) => (
              <motion.a
                key={i}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                whileHover={{ y: -4, boxShadow: 'var(--shadow-hover)' }}
                className="card"
                style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left' }}
              >
                <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-emerald-light)', color: 'var(--accent-emerald-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {l.icon}
                </span>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 3, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l.label}</div>
                  <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-primary)' }}>{l.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.a
            href="mailto:divyal0612@gmail.com"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn btn-primary"
            style={{ fontSize: 16, padding: '16px 40px' }}
          >
            <Send size={18} />
            Send me a message
          </motion.a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
