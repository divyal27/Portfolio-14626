import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    company: 'Hisan Labs Pvt. Ltd.',
    role: 'DevOps Intern',
    period: 'Feb 2026 – Present',
    location: 'Pune, India',
    color: 'var(--accent-emerald)',
    bg: 'var(--accent-emerald-light)',
    bullets: [
      'Wrote and maintained Python & Bash automation scripts for infrastructure provisioning, reducing manual effort by ~50% via Ansible playbooks.',
      'Monitored system health using Prometheus and ELK Stack; reduced MTTR by ~35% through improved alerting and structured runbooks.',
      'Built and maintained GitHub Actions CI/CD pipelines for containerized deployments, cutting deployment failures by ~30%.',
    ],
    tags: ['Python', 'Bash', 'Ansible', 'Prometheus', 'ELK', 'GitHub Actions', 'Docker'],
  },
  {
    company: 'Widesoftech Pvt. Ltd.',
    role: 'Full Stack Web Development Intern',
    period: 'Jan 2026 – Feb 2026',
    location: 'Pune, India',
    color: 'var(--accent-coral)',
    bg: 'var(--accent-coral-light)',
    bullets: [
      'Built and shipped InternMeets (live: internmeets.com) end-to-end — feature development, performance troubleshooting, and production issue resolution within a 4-week timeline.',
      'Used Git/GitHub for version control, code integration, and deployment; contributed to team knowledge-sharing and documentation.',
    ],
    tags: ['React', 'Node.js', 'Git', 'Full Stack', 'Production'],
  },
]

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-soft)' }}>
      <div className="container">
        <span className="section-tag">./experience.log</span>
        <h2 className="section-title">Work Experience</h2>
        <p className="section-sub">Real-world production experience across DevOps automation and full-stack engineering.</p>

        <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="card"
              style={{ padding: '32px 36px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 'var(--radius-pill)', background: exp.bg, color: exp.color, fontSize: 13, fontWeight: 700, marginBottom: 10 }}>
                    {exp.company}
                  </div>
                  <h3 style={{ fontSize: 22, marginBottom: 4 }}>{exp.role}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, fontFamily: 'var(--font-mono)' }}>{exp.location}</p>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', background: 'var(--bg-soft)', padding: '6px 14px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--border-soft)', whiteSpace: 'nowrap' }}>
                  {exp.period}
                </span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                {exp.bullets.map((b, j) => (
                  <li key={j} style={{ display: 'flex', gap: 12, color: 'var(--text-secondary)', fontSize: 15.5, lineHeight: 1.65 }}>
                    <span style={{ color: exp.color, marginTop: 3, flexShrink: 0 }}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {exp.tags.map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
