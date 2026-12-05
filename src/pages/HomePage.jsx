import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  GraduationCap,
  Building2,
  Quote
} from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import InternshipCard from '../components/InternshipCard';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { mockPlatformStats, mockTestimonials } from '../data/mockUsers';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();
  const { allJobs, internships, applications } = useApp();

  const handleHeroSearch = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (location.trim()) params.set('loc', location.trim());
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const featuredJobs = allJobs.filter((j) => j.featured).slice(0, 3);
  const featuredInternships = internships.filter((i) => i.featured).slice(0, 3);

  const services = [
    {
      title: 'Full-time and early career jobs',
      desc: 'Filter sample roles by city, work mode, experience, and salary in LPA.'
    },
    {
      title: 'Student internships',
      desc: 'Discover remote and hybrid internships with stipend details and durations.'
    },
    {
      title: 'Freelance project board',
      desc: 'Browse fixed-scope client projects, submit demo proposals, and share portfolios.'
    },
    {
      title: 'Skills and learning tracks',
      desc: 'Enroll in structured skill roadmaps built for Indian tech and business careers.'
    }
  ];

  const steps = [
    { step: '01', title: 'Select a demo role', desc: 'Switch between Student, Job Seeker, Freelancer, Employer, or Admin.' },
    { step: '02', title: 'Filter by skill and city', desc: 'Narrow listings by stack, stipend, salary band, and work mode.' },
    { step: '03', title: 'Bookmark and track locally', desc: 'Save opportunities and manage demo applications in browser storage.' }
  ];

  return (
    <PublicLayout>
      {/* Asymmetric Split Hero with Live Product Preview */}
      <section className="section" style={{ paddingTop: '48px', paddingBottom: '56px' }}>
        <div className="container">
          <div className="hero-split" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <div className="demo-banner" style={{ marginBottom: '16px' }}>
                <span className="status-dot" /> Frontend demo · Sample Indian career data
              </div>
              <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)', fontWeight: 600, letterSpacing: '-0.025em', marginBottom: '16px' }}>
                Connect your skills to real career paths
              </h1>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', maxWidth: '520px', marginBottom: '24px' }}>
                YuvaSetu brings Indian students, job seekers, freelancers, and employers together in one clear workspace.
              </p>

              <div style={{ marginBottom: '20px' }}>
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  location={location}
                  onLocationChange={setLocation}
                  onSubmit={handleHeroSearch}
                  queryPlaceholder="Search role or skill"
                  locationPlaceholder="City or Remote"
                  buttonLabel="Search"
                />
              </div>

              <div className="flex-wrap" style={{ gap: '12px' }}>
                <Link to="/jobs">
                  <Button size="lg">
                    Explore jobs <ArrowRight size={16} strokeWidth={1.6} />
                  </Button>
                </Link>
                <Link to="/internships">
                  <Button variant="secondary" size="lg">
                    Browse internships
                  </Button>
                </Link>
              </div>
            </div>

            {/* Product Preview Moment */}
            <div
              className="glass-card"
              style={{
                padding: '20px',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-md)',
                background: 'var(--bg-card)'
              }}
            >
              <div className="flex-between" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Opportunity ledger</div>
                  <div style={{ fontSize: '15px', fontWeight: 600 }}>Active demo pipeline</div>
                </div>
                <span className="badge badge-purple tabular-nums">{applications.length} tracked</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                {allJobs.slice(0, 3).map((job, idx) => (
                  <Link
                    key={job.id}
                    to={`/jobs/${job.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      background: idx === 0 ? 'var(--accent-soft)' : 'var(--bg-primary)',
                      border: `1px solid ${idx === 0 ? 'var(--accent-border)' : 'var(--border-subtle)'}`
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {job.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {job.company} · {job.workType}
                      </div>
                    </div>
                    <div className="tabular-nums" style={{ fontSize: '13px', fontWeight: 600, color: idx === 0 ? 'var(--accent)' : 'var(--text-primary)', flexShrink: 0 }}>
                      {job.salaryDisplay}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="flex-between" style={{ fontSize: '12px', color: 'var(--text-muted)', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                <span>LocalStorage demo state</span>
                <Link to="/dashboard/student" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                  Open dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="section-sm" style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="grid grid-4">
            {mockPlatformStats.map((stat) => (
              <div key={stat.label} style={{ padding: '8px 0' }}>
                <div className="tabular-nums" style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
                  {stat.value}
                </div>
                <div style={{ fontWeight: 500, fontSize: '14px', marginTop: '4px' }}>{stat.label}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="section">
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '24px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 500, marginBottom: '4px' }}>Featured roles</div>
              <h2 style={{ fontSize: '26px', margin: 0 }}>Latest jobs on YuvaSetu</h2>
            </div>
            <Link to="/jobs">
              <Button variant="secondary" size="sm">
                View all jobs <ArrowRight size={14} strokeWidth={1.6} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Internships */}
      <section className="section-sm">
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '24px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 500, marginBottom: '4px' }}>Student kickstart</div>
              <h2 style={{ fontSize: '26px', margin: 0 }}>Featured internships</h2>
            </div>
            <Link to="/internships">
              <Button variant="secondary" size="sm">
                View all internships <ArrowRight size={14} strokeWidth={1.6} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-3">
            {featuredInternships.map((item) => (
              <InternshipCard key={item.id} internship={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Services and Features */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 560, marginBottom: '28px' }}>
            <div style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 500, marginBottom: '4px' }}>Platform modules</div>
            <h2 style={{ fontSize: '26px', marginBottom: '8px' }}>Built for every career stage</h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
              Dedicated tools for students, early-career professionals, freelancers, and hiring teams.
            </p>
          </div>
          <div className="grid grid-4">
            {services.map((srv, index) => (
              <div key={srv.title} className="glass-card" style={{ padding: '20px' }}>
                <div className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  0{index + 1}
                </div>
                <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{srv.title}</h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How YuvaSetu Works */}
      <section className="section-sm">
        <div className="container">
          <div className="glass-card" style={{ padding: '32px', background: 'var(--bg-secondary)' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>How YuvaSetu works</h2>
            <div className="grid grid-3">
              {steps.map((s) => (
                <div key={s.step}>
                  <div className="tabular-nums" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', marginBottom: '8px' }}>
                    Step {s.step}
                  </div>
                  <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>{s.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student and Employer Benefits */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                <GraduationCap size={16} strokeWidth={1.6} /> For students and talent
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Start your career with clarity</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Sample internships and entry-level roles
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Skill tracks and freelance portfolio briefs
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Local bookmarking and application tracking
                </li>
              </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                <Building2 size={16} strokeWidth={1.6} /> For employers and businesses
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Hire and manage applicants</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Publish demo jobs from the Employer Hub
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Review candidate applications and update status
                </li>
                <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Check size={16} strokeWidth={1.6} style={{ color: 'var(--accent)' }} /> Connect with independent freelance specialists
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-sm">
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>Sample testimonials</div>
            <h2 style={{ fontSize: '26px', margin: 0 }}>Demo persona feedback</h2>
          </div>
          <div className="grid grid-3">
            {mockTestimonials.map((t) => (
              <div key={t.id} className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Quote size={18} strokeWidth={1.6} style={{ color: 'var(--text-muted)' }} />
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>"{t.quote}"</p>
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section">
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '40px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '24px',
              background: 'var(--bg-secondary)'
            }}
          >
            <div style={{ maxWidth: 520 }}>
              <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Explore the YuvaSetu demo</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Switch between Student, Job Seeker, Freelancer, Employer, and Admin workspaces.
              </p>
            </div>
            <div className="flex-wrap" style={{ gap: '12px' }}>
              <Link to="/register">
                <Button size="lg">Create demo account</Button>
              </Link>
              <Link to="/freelance">
                <Button variant="secondary" size="lg">Explore freelance</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .hero-split { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </PublicLayout>
  );
}
