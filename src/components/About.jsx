import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cloud, GitBranch, Activity, ShieldCheck } from 'lucide-react'

const stats = [
  { icon: <Cloud size={22} />, label: 'Cloud platforms', value: 'AWS · GCP · Azure' },
  { icon: <GitBranch size={22} />, label: 'CI/CD', value: 'GitHub Actions · Jenkins · ArgoCD' },
  { icon: <Activity size={22} />, label: 'Observability', value: 'Prometheus · Grafana · ELK' },
  { icon: <ShieldCheck size={22} />, label: 'Reduced MTTR by', value: '~35%' },
]

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.span
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-tag"
        >
          ./about_me.sh
        </motion.span>

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 56, alignItems: 'center' }} className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="section-title">
              From writing scripts to running platforms.
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 17, marginBottom: 20 }}>
              I'm a final-year Computer Engineering student at SPPU (2027) currently working as a
              DevOps Intern at Hisan Labs, where I build automation, monitor production systems,
              and ship CI/CD pipelines that reduce manual toil and deployment failures.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: 17, marginBottom: 32 }}>
              My focus is reliability engineering — provisioning cloud infrastructure as code,
              keeping systems observable, and designing pipelines that fail safely and recover fast.
              I care about clean automation, security-by-default, and writing runbooks future-me
              will thank me for.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                  className="card"
                  style={{ padding: '18px 20px' }}
                >
                  <div style={{ color: 'var(--accent-emerald)', marginBottom: 10 }}>{s.icon}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{s.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card terminal-card"
            style={{ overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', gap: 8, padding: '14px 18px', borderBottom: '1px solid var(--border-soft)', background: 'var(--bg-soft)' }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF7A59' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#F2B705' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#10B981' }} />
              <span style={{ marginLeft: 12, fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>divyal@portfolio:~</span>
            </div>
            <div className="mono" style={{ padding: '24px 22px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-primary)' }}>
              <p><span style={{ color: 'var(--accent-emerald-dark)' }}>$</span> whoami</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>Divyal Padalkar — DevOps / SRE Engineer</p>

              <p><span style={{ color: 'var(--accent-emerald-dark)' }}>$</span> cat education.yaml</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
                degree: B.E. Computer Engineering<br />
                university: SPPU, Pune<br />
                graduating: 2027
              </p>

              <p><span style={{ color: 'var(--accent-emerald-dark)' }}>$</span> kubectl get role --watch</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
                NAME&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;STATUS<br />
                devops-intern&nbsp;&nbsp;Running<br />
                sre-engineer&nbsp;&nbsp;&nbsp;&nbsp;Pending
              </p>

              <p><span style={{ color: 'var(--accent-emerald-dark)' }}>$</span> echo $STATUS</p>
              <p style={{ color: 'var(--accent-emerald-dark)', fontWeight: 600 }}>"Available for opportunities ✓"</p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
