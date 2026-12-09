import { useState } from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function ResumeBuilderPage() {
  const { currentUser, addToast } = useApp();

  const defaultDraft = {
    fullName: (currentUser?.name || 'Ananya Sharma').replace(/\s*\(Demo\)/g, ''),
    headline: currentUser?.headline || 'B.Tech CSE Final Year | React & UI/UX Enthusiast',
    email: currentUser?.email || 'ananya.demo@yuvasetu.in',
    phone: currentUser?.phone || '+91 98765 00101',
    location: currentUser?.location || 'Pune, Maharashtra',
    summary: currentUser?.bio || 'Final-year Computer Science student building responsive React interfaces and clean design systems.',
    education: currentUser?.college || 'Sample Institute of Technology, Pune (2023 - 2027)',
    experience: 'Frontend Intern (Sample) — Built reusable UI components and localStorage workflows.',
    projects: 'YuvaSetu Career Portal UI — React 18, Vite, React Router, and responsive CSS architecture.',
    skills: (currentUser?.skills || ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Figma']).join(', ')
  };

  const [draft, setDraft] = useLocalStorage('yuvasetu_resume_draft', defaultDraft);
  const [savedNotice, setSavedNotice] = useState(false);

  const handlePrint = () => {
    setSavedNotice(true);
    window.print();
  };

  const handleReset = () => {
    setDraft(defaultDraft);
    setSavedNotice(false);
    addToast('Resume draft reset to current profile', 'info');
  };

  return (
    <DashboardLayout
      title="Resume builder"
      subtitle="Edit your details locally and print or save as PDF from your browser"
      badge="Frontend tool · LocalStorage"
      actions={
        <div className="flex-wrap">
          <Button variant="secondary" size="sm" onClick={handleReset}>
            <RotateCcw size={14} strokeWidth={1.6} /> Sync from profile
          </Button>
          <Button size="sm" onClick={handlePrint}>
            <Printer size={14} strokeWidth={1.6} /> Print / Save PDF
          </Button>
        </div>
      }
    >
      <div className="resume-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
        {/* Editor Form */}
        <div className="glass-card no-print" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>Resume details</h3>
          <div className="grid grid-2">
            <FormInput
              label="Full name"
              name="fullName"
              value={draft.fullName}
              onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
            />
            <FormInput
              label="Location"
              name="location"
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
            />
          </div>
          <FormInput
            label="Headline"
            name="headline"
            value={draft.headline}
            onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
          />
          <div className="grid grid-2">
            <FormInput
              label="Email"
              name="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            />
            <FormInput
              label="Phone"
              name="phone"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
            />
          </div>
          <FormInput
            as="textarea"
            rows={3}
            label="Summary"
            name="summary"
            value={draft.summary}
            onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
          />
          <FormInput
            label="Education"
            name="education"
            value={draft.education}
            onChange={(e) => setDraft({ ...draft, education: e.target.value })}
          />
          <FormInput
            as="textarea"
            rows={2}
            label="Experience"
            name="experience"
            value={draft.experience}
            onChange={(e) => setDraft({ ...draft, experience: e.target.value })}
          />
          <FormInput
            as="textarea"
            rows={2}
            label="Key project"
            name="projects"
            value={draft.projects}
            onChange={(e) => setDraft({ ...draft, projects: e.target.value })}
          />
          <FormInput
            label="Skills (comma-separated)"
            name="skills"
            value={draft.skills}
            onChange={(e) => setDraft({ ...draft, skills: e.target.value })}
          />
          {savedNotice && (
            <div style={{ fontSize: '12px', color: 'var(--status-success)' }}>
              Print dialog opened. Choose "Save as PDF" in your browser to export.
            </div>
          )}
        </div>

        {/* Live A4-style Preview */}
        <div
          id="resume-print-sheet"
          className="glass-card"
          style={{
            padding: '32px',
            background: '#ffffff',
            color: '#18181b',
            border: '1px solid var(--border-medium)'
          }}
        >
          <div style={{ borderBottom: '2px solid #18181b', paddingBottom: '16px', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '24px', margin: '0 0 4px', color: '#18181b' }}>{draft.fullName}</h2>
            <div style={{ fontSize: '14px', color: '#52525b', marginBottom: '8px' }}>{draft.headline}</div>
            <div className="tabular-nums" style={{ fontSize: '12px', color: '#71717a', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <span>{draft.email}</span>
              <span>·</span>
              <span>{draft.phone}</span>
              <span>·</span>
              <span>{draft.location}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13px', lineHeight: 1.55 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: 'var(--accent)', marginBottom: '4px' }}>Summary</div>
              <p style={{ margin: 0, color: '#3f3f46' }}>{draft.summary}</p>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: 'var(--accent)', marginBottom: '4px' }}>Education</div>
              <p style={{ margin: 0, color: '#3f3f46' }}>{draft.education}</p>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: 'var(--accent)', marginBottom: '4px' }}>Experience</div>
              <p style={{ margin: 0, color: '#3f3f46' }}>{draft.experience}</p>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: 'var(--accent)', marginBottom: '4px' }}>Projects</div>
              <p style={{ margin: 0, color: '#3f3f46' }}>{draft.projects}</p>
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: 'var(--accent)', marginBottom: '6px' }}>Skills</div>
              <div className="flex-wrap">
                {draft.skills
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((skill) => (
                    <span key={skill} className="badge">{skill}</span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .resume-grid { grid-template-columns: 1fr !important; }
        }
        @media print {
          body * { visibility: hidden; }
          #resume-print-sheet, #resume-print-sheet * { visibility: visible; }
          #resume-print-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            box-shadow: none !important;
          }
        }
      `}</style>
    </DashboardLayout>
  );
}
