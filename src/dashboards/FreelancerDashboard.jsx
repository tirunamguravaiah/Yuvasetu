import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { demoRoleProfiles } from '../data/mockUsers';

export default function FreelancerDashboard() {
  const { currentUser, projects, applications } = useApp();
  const proposals = applications.filter((a) => a.type === 'freelance');
  const portfolio = currentUser?.portfolioItems || demoRoleProfiles.freelancer.portfolioItems;

  return (
    <DashboardLayout
      title={`Freelancer studio · ${currentUser?.name}`}
      subtitle={currentUser?.headline}
      badge="Freelancer dashboard · Demo"
      actions={
        <Link to="/freelance">
          <Button size="sm">Find projects</Button>
        </Link>
      }
    >
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        <StatCard label="Open projects" value={projects.length} hint="Sample briefs" />
        <StatCard label="Submitted proposals" value={proposals.length} hint="Demo proposals" />
        <StatCard label="Portfolio items" value={portfolio.length} hint="Sample case studies" />
        <StatCard label="Indicative rate" value={currentUser?.hourlyRate || '₹1,200/hr'} hint="Sample rate" />
      </div>

      <div className="grid grid-2" style={{ marginBottom: '28px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Portfolio overview</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {portfolio.map((item) => (
              <div key={item.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                <span className="badge badge-teal" style={{ marginBottom: '6px' }}>{item.category}</span>
                <div style={{ fontWeight: 500, fontSize: '14px' }}>{item.title}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.outcome}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Submitted proposals and status</h3>
          {proposals.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>
              No freelance proposals submitted yet. Open any project to submit a demo proposal.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {proposals.map((p) => (
                <div key={p.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                  <div className="flex-between">
                    <span style={{ fontWeight: 500, fontSize: '14px' }}>{p.title}</span>
                    <span className="badge badge-amber">{p.status}</span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{p.note}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <h2 style={{ fontSize: '18px', marginBottom: '16px' }}>Available freelance projects</h2>
      <div className="grid grid-2">
        {projects.slice(0, 4).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </DashboardLayout>
  );
}
