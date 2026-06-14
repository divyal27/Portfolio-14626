import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillGroups = [
  {
    title: 'Cloud & IaC',
    color: 'var(--accent-emerald)',
    bg: 'var(--accent-emerald-light)',
    skills: ['AWS (EC2, S3, IAM, VPC, CloudWatch)', 'GCP', 'Azure', 'Terraform', 'Ansible'],
  },
  {
    title: 'Containers & Orchestration',
    color: 'var(--accent-coral)',
    bg: 'var(--accent-coral-light)',
    skills: ['Docker', 'Kubernetes', 'Cloud-native practices', 'Helm basics'],
  },
  {
    title: 'CI/CD & Automation',
    color: '#0EA5E9',
    bg: '#E0F4FE',
    skills: ['GitHub Actions', 'Jenkins', 'ArgoCD (GitOps)', 'Python & Bash scripting'],
  },
  {
    title: 'Monitoring & Reliability',
    color: '#F2B705',
    bg: '#FEF6DB',
    skills: ['Prometheus', 'Grafana', 'ELK Stack', 'CloudWatch', 'Incident response & runbooks'],
  },
  {
    title: 'Core Engineering',
    color: '#8B5CF6',
    bg: '#EDE9FE',
    skills: ['Linux CLI', 'Git/GitHub', 'REST APIs', 'SQL', 'Java, JavaScript'],
  },
]

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-soft)' }}>
      <div className="container">
        <span className="section-tag">Toolbox</span>
        <h2 className="section-title">Skills & technologies</h2>
        <p className="section-sub">
          A practical stack assembled through internships, projects, and a steady habit of breaking
          things in a sandbox before they break in production.
        </p>

        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card"
              style={{ padding: 24 }}
            >
              <div style={{
                display: 'inline-flex', padding: '6px 14px', borderRadius: 'var(--radius-pill)',
                background: g.bg, color: g.color, fontWeight: 700, fontSize: 14, marginBottom: 16,
              }}>
                {g.title}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {g.skills.map((s) => (
                  <li key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-secondary)', fontSize: 15 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: g.color, flexShrink: 0 }} />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
