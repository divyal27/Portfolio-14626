import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import OrbBackground from './OrbBackground'

export default function Hero() {
  return (
    <section id="hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <OrbBackground />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 100 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="pill pill-accent" style={{ marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-emerald)', display: 'inline-block' }} />
            Open to SRE / DevOps / DevSecOps roles
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          style={{ fontSize: 'clamp(40px, 7vw, 84px)', maxWidth: 880, marginTop: 16 }}
        >
          Hi, I'm Divyal — I build
          <br />
          <span style={{ color: 'var(--accent-emerald)' }}>
            <TypeAnimation
              sequence={[
                'reliable cloud platforms.', 2000,
                'automated CI/CD pipelines.', 2000,
                'secure-by-default infra.', 2000,
                'observability that scales.', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          style={{ marginTop: 24, fontSize: 19, color: 'var(--text-secondary)', maxWidth: 580 }}
        >
          Computer Engineering student & DevOps Intern building production-grade infrastructure with AWS, Kubernetes, Terraform, and GitOps — focused on reliability, automation, and security.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap' }}
        >
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="/Divyal_Padalkar_Resume.pdf" className="btn btn-outline" download>Download Resume</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{ display: 'flex', gap: 20, marginTop: 56 }}
        >
          {[
            { icon: <Github size={20} />, href: 'https://github.com/divyal27' },
            { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/divyal-padalkar' },
            { icon: <Mail size={20} />, href: 'mailto:divyal0612@gmail.com' },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{
                width: 48, height: 48, borderRadius: '50%', background: 'var(--bg-card)',
                border: '1px solid var(--border-soft)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: 'var(--text-primary)', boxShadow: 'var(--shadow-soft)',
                transition: 'transform 0.25s ease, color 0.25s ease',
              }}
              className="social-icon"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 0.8 }, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
        style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          color: 'var(--text-muted)', zIndex: 1,
        }}
        aria-label="Scroll down"
      >
        <ArrowDown size={28} />
      </motion.a>

      <style>{`
        .social-icon:hover { transform: translateY(-4px); color: var(--accent-emerald); }
      `}</style>
    </section>
  )
}
