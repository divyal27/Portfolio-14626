import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award } from 'lucide-react'

const certs = [
  {
    title: 'Advanced Testing Practices Using AWS DevOps Tools',
    issuer: 'Amazon Web Services',
    color: '#FF9900',
    bg: '#FFF4E0',
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    color: '#C96442',
    bg: '#FDF0EC',
  },
  {
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    color: '#C96442',
    bg: '#FDF0EC',
  },
]

export default function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="section">
      <div className="container">
        <span className="section-tag">Credentials</span>
        <h2 className="section-title">Certifications</h2>

        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {certs.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(20,36,30,0.1)' }}
              className="card"
              style={{ padding: '24px 26px', display: 'flex', gap: 16, alignItems: 'flex-start' }}
            >
              <span style={{ width: 44, height: 44, borderRadius: 12, background: c.bg, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Award size={22} />
              </span>
              <div>
                <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, lineHeight: 1.4 }}>{c.title}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
