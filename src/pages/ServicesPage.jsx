import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, Laptop, BookOpen, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import Button from '../components/Button';

export default function ServicesPage() {
  const offerings = [
    {
      icon: Briefcase,
      title: 'Job discovery and matching',
      desc: 'Search full-time sample jobs across engineering, design, analytics, and business roles with salary and work-type filters.',
      to: '/jobs',
      cta: 'Explore jobs'
    },
    {
      icon: GraduationCap,
      title: 'Campus and remote internships',
      desc: 'Structured internships for college students with clear stipends, durations, and mentorship perks.',
      to: '/internships',
      cta: 'Browse internships'
    },
    {
      icon: Laptop,
      title: 'Freelance project board',
      desc: 'Connect independent creators and developers with fixed-budget startup deliverables.',
      to: '/freelance',
      cta: 'View projects'
    },
    {
      icon: BookOpen,
      title: 'Skill development tracks',
      desc: 'Curated learning modules for React, Figma, Python, Cloud, and technical interview prep.',
      to: '/skills',
      cta: 'View skills'
    },
    {
      icon: Building2,
      title: 'Employer hiring suite (demo)',
      desc: 'Post new sample job openings, manage active listings, and review demo candidate applications.',
      to: '/dashboard/employer',
      cta: 'Open employer hub'
    },
    {
      icon: ShieldCheck,
      title: 'Moderation and trust (demo)',
      desc: 'Admin demonstration console to inspect platform metrics, manage demo users, and moderate listings.',
      to: '/dashboard/admin',
      cta: 'Open admin demo'
    }
  ];

  return (
    <PublicLayout>
      <div className="page-header">
        <div className="container">
          <div className="demo-banner" style={{ marginBottom: '12px' }}>
            <span className="status-dot" /> Platform capabilities
          </div>
          <h1 className="page-title">YuvaSetu services</h1>
          <p className="page-subtitle">Explore every module available in the YuvaSetu frontend platform.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {offerings.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card glass-card-hover" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Icon size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} />
                  <h3 style={{ margin: 0, fontSize: '17px' }}>{item.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>{item.desc}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                    <Link to={item.to}>
                      <Button variant="secondary" size="sm">
                        {item.cta} <ArrowRight size={14} strokeWidth={1.6} />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
