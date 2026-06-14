import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { ExternalLink, Github, Server, Activity, ShieldCheck } from 'lucide-react'

const categories = [
  {
    id: 'devops',
    label: 'DevOps',
    icon: <Server size={16} />,
    color: '#10B981',
    bg: '#D1FAE5',
    projects: [
      {
        title: 'GitOps-Driven Kubernetes Platform on AWS EKS',
        description: 'Provisioned scalable AWS infrastructure (EC2, VPC, IAM, S3) using Terraform as IaC. Deployed and managed containerized workloads on EKS with GitOps automated rollouts via ArgoCD. Integrated CloudWatch for system performance monitoring and platform reliability.',
        tags: ['AWS', 'EKS', 'Terraform', 'ArgoCD', 'Kubernetes', 'CloudWatch', 'GitOps'],
        github: 'https://github.com/divyal27/GitOps-driven-Kubernetes-Platform-on-AWS-EKS',
      },
      {
        title: 'Multi-Environment CI/CD Pipeline with Feature Environments',
        description: 'Built a complete CI/CD workflow that spins up ephemeral per-feature environments on every PR, enabling parallel testing and isolated review. Automated build, test, and teardown lifecycle per branch using GitHub Actions.',
        tags: ['GitHub Actions', 'Docker', 'CI/CD', 'Feature Environments', 'Automation'],
        github: 'https://github.com/divyal27/Multi-environment-ci-cd-Pipeline-with-Feature-Environments',
      },
      {
        title: 'Centralized Observability Platform',
        description: 'Unified monitoring stack using Prometheus for metrics, Grafana for dashboards, and the ELK Stack for log aggregation — giving a single pane of glass view across services for faster incident detection and root cause analysis.',
        tags: ['Prometheus', 'Grafana', 'ELK Stack', 'Alerting', 'Monitoring', 'Log Aggregation'],
        github: 'https://github.com/divyal27/centralized-observability-platform',
      },
    ],
  },
  {
    id: 'sre',
    label: 'SRE',
    icon: <Activity size={16} />,
    color: '#0EA5E9',
    bg: '#E0F4FE',
    projects: [
      {
        title: 'SLOps SRE Platform',
        description: 'End-to-end SLI/SLO management platform with error-budget tracking, burn-rate alerting, and dashboards to drive data-driven reliability decisions and enforce accountability without blame culture.',
        tags: ['SLI/SLO', 'Error Budgets', 'Prometheus', 'Grafana', 'Alertmanager'],
        github: 'https://github.com/divyal27/slops-sre-platform',
      },
      {
        title: 'Remediate-SLOps',
        description: 'Automated remediation engine that triggers predefined runbooks and self-healing actions when SLO breaches are detected — reducing manual incident response burden and improving MTTR at scale.',
        tags: ['Auto-Remediation', 'SLO Breach', 'Runbooks', 'Python', 'Incident Response'],
        github: 'https://github.com/divyal27/Remidate-SlOps',
      },
      {
        title: 'SRE Capacity Management',
        description: 'Capacity planning and demand forecasting toolkit that analyzes historical resource utilization trends, projects future needs, and surfaces proactive scaling recommendations before saturation occurs.',
        tags: ['Capacity Planning', 'Forecasting', 'Python', 'Metrics Analysis', 'Scaling'],
        github: 'https://github.com/divyal27/sre-capacity-manage',
      },
    ],
  },
  {
    id: 'devsecops',
    label: 'DevSecOps',
    icon: <ShieldCheck size={16} />,
    color: '#FF7A59',
    bg: '#FFE4DC',
    projects: [
      {
        title: 'Shift-Left Security Pipeline',
        description: 'Integrated SAST, SCA (dependency scanning), and container image scanning directly into CI pipelines so vulnerabilities are caught at commit time — not post-deployment. Includes policy gates that block insecure builds.',
        tags: ['SAST', 'SCA', 'Container Scanning', 'GitHub Actions', 'Security Gates'],
        github: 'https://github.com/divyal27/shift-left-security-pipeline',
      },
      {
        title: 'Zero-Trust AWS Network Security Architecture',
        description: 'Designed a segmented VPC architecture that enforces zero-trust principles: least-privilege IAM, private subnets, security group micro-segmentation, VPC endpoints, and network flow logging for full traffic visibility.',
        tags: ['AWS', 'Zero Trust', 'VPC', 'IAM', 'Security Groups', 'Network Security'],
        github: 'https://github.com/divyal27/Zero-Trust-AWS-Network-Security-Architecture',
      },
      {
        title: 'Container Supply Chain Security & Compliance',
        description: 'Secured the container build-to-deploy supply chain with image signing (Cosign), SBOM generation (Syft), policy enforcement (OPA/Conftest), and compliance reporting — ensuring only trusted, auditable images reach production.',
        tags: ['Cosign', 'SBOM', 'Syft', 'OPA', 'Conftest', 'Supply Chain Security'],
        github: 'https://github.com/divyal27/Container-Supply-Chain-Security-Compliance',
      },
    ],
  },
]

function ProjectCard({ project, color, bg, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(20,36,30,0.12)' }}
      className="card"
      style={{ padding: '28px 28px', display: 'flex', flexDirection: 'column', height: '100%', cursor: 'default' }}
    >
      <h3 style={{ fontSize: 18, marginBottom: 12, lineHeight: 1.35 }}>{project.title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.7, flexGrow: 1, marginBottom: 20 }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
        {project.tags.map((t) => (
          <span key={t} style={{ padding: '4px 10px', borderRadius: 'var(--radius-pill)', background: bg, color, fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
            {t}
          </span>
        ))}
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color, fontWeight: 700, fontSize: 14, transition: 'gap 0.2s ease' }}
        className="project-link"
      >
        <Github size={16} />
        View on GitHub
        <ExternalLink size={13} />
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('devops')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const current = categories.find((c) => c.id === active)

  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-tag">ls ~/projects/</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">
          Production-grade infrastructure projects across DevOps, Site Reliability Engineering,
          and DevSecOps — each solving a real platform engineering challenge.
        </p>

        {/* Category tabs */}
        <div ref={ref} style={{ display: 'flex', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 24px', borderRadius: 'var(--radius-pill)',
                border: `2px solid ${active === cat.id ? cat.color : 'var(--border-soft)'}`,
                background: active === cat.id ? cat.bg : 'var(--bg-card)',
                color: active === cat.id ? cat.color : 'var(--text-secondary)',
                fontWeight: 700, fontSize: 15, cursor: 'pointer',
                transition: 'all 0.25s ease',
                fontFamily: 'var(--font-body)',
              }}
            >
              {cat.icon}
              {cat.label}
              <span style={{ fontSize: 13, opacity: 0.7 }}>({cat.projects.length})</span>
            </motion.button>
          ))}
        </div>

        {/* Category description bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active + '-bar'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32,
              padding: '14px 20px', borderRadius: 'var(--radius-md)',
              background: current.bg, border: `1px solid ${current.color}30`,
            }}
          >
            <span style={{ color: current.color }}>{current.icon}</span>
            <span style={{ fontWeight: 600, color: current.color, fontSize: 15 }}>
              {current.label} Projects
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
              — {current.id === 'devops' && 'Infrastructure automation, CI/CD pipelines, and cloud-native platform engineering.'}
              {current.id === 'sre' && 'SLO-driven reliability, automated remediation, and capacity planning at scale.'}
              {current.id === 'devsecops' && 'Shift-left security, zero-trust architecture, and supply chain hardening.'}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}
          >
            {current.projects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                color={current.color}
                bg={current.bg}
                delay={i * 0.08}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .project-link:hover { gap: 12px !important; }
      `}</style>
    </section>
  )
}
