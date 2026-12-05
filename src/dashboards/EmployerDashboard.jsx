import { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';

export default function EmployerDashboard() {
  const { currentUser, allJobs, customJobs, postNewJob, deleteCustomJob, applications, updateApplicationStatus } = useApp();

  const [form, setForm] = useState({
    title: '',
    location: 'Bengaluru, Karnataka',
    workType: 'Hybrid',
    category: 'Engineering',
    experience: '1-3 Years',
    salaryDisplay: '₹8.0 - 11.0 LPA',
    salaryLPA: 9.5,
    skills: 'React.js, JavaScript, CSS3',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handlePostJob = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Job title is required';
    if (form.description.trim().length < 15) nextErrors.description = 'Description must be at least 15 characters';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    postNewJob({
      title: `${form.title.trim()} (Demo Post)`,
      company: currentUser?.companyName || 'Aarav Cloud Labs (Demo)',
      location: form.location,
      workType: form.workType,
      category: form.category,
      experience: form.experience,
      salaryLPA: Number(form.salaryLPA) || 8,
      salaryDisplay: form.salaryDisplay,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      description: form.description.trim(),
      responsibilities: ['Collaborate with product and engineering teams (Demo).'],
      requirements: ['Relevant portfolio or practical experience (Demo).']
    });

    setForm((prev) => ({ ...prev, title: '', description: '' }));
  };

  return (
    <DashboardLayout
      title={`Employer hub · ${currentUser?.companyName || currentUser?.name}`}
      subtitle="Post sample jobs, manage listings, and review demo candidate applications"
      badge="Employer dashboard · Demo"
    >
      <div className="grid grid-4" style={{ marginBottom: '28px' }}>
        <StatCard label="Total active jobs" value={allJobs.length} hint="Includes your demo posts" />
        <StatCard label="Your posted jobs" value={customJobs.length} hint="Saved in localStorage" />
        <StatCard label="Demo applications" value={applications.length} hint="Candidate pipeline" />
        <StatCard label="Company profile" value="Verified" hint="Demo employer badge" />
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start', marginBottom: '28px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Post a new demo job</h3>
          <form onSubmit={handlePostJob} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} noValidate>
            <FormInput
              label="Job title"
              name="title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="React Frontend Engineer"
              error={errors.title}
            />
            <div className="grid grid-2">
              <FormInput
                label="Location"
                name="location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
              <FormInput
                as="select"
                label="Work type"
                name="workType"
                value={form.workType}
                onChange={(e) => setForm({ ...form, workType: e.target.value })}
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </FormInput>
            </div>
            <div className="grid grid-2">
              <FormInput
                as="select"
                label="Category"
                name="category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Data & Analytics">Data & Analytics</option>
                <option value="Marketing">Marketing</option>
              </FormInput>
              <FormInput
                label="Salary range"
                name="salaryDisplay"
                value={form.salaryDisplay}
                onChange={(e) => setForm({ ...form, salaryDisplay: e.target.value })}
              />
            </div>
            <FormInput
              label="Skills (comma-separated)"
              name="skills"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
            />
            <FormInput
              as="textarea"
              rows={3}
              label="Role description"
              name="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe key responsibilities and sample scope"
              error={errors.description}
            />
            <Button type="submit">
              <PlusCircle size={16} strokeWidth={1.6} /> Publish demo job
            </Button>
          </form>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Candidate applications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {applications.map((app) => (
              <div key={app.id} style={{ padding: '12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                <div className="flex-between" style={{ flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '14px' }}>{app.title}</div>
                    <div className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {app.organization} · Applied {app.appliedAt}
                    </div>
                  </div>
                  <select
                    className="form-control"
                    style={{ width: 'auto', padding: '4px 8px', fontSize: '13px' }}
                    value={app.status}
                    onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                    aria-label={`Status for ${app.title}`}
                  >
                    <option value="Submitted (Demo)">Submitted (Demo)</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interview Scheduled">Interview Scheduled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Your posted demo jobs ({customJobs.length})</h3>
        {customJobs.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
            No custom demo jobs posted yet. Use the form above to publish one and view it in the Jobs listing.
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Work type</th>
                  <th>Salary</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {customJobs.map((job) => (
                  <tr key={job.id}>
                    <td><strong>{job.title}</strong></td>
                    <td>{job.location}</td>
                    <td><span className="badge">{job.workType}</span></td>
                    <td className="tabular-nums">{job.salaryDisplay}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => setConfirmDeleteId(job.id)}>
                        <Trash2 size={14} strokeWidth={1.6} /> Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={Boolean(confirmDeleteId)} onClose={() => setConfirmDeleteId(null)} title="Confirm removal">
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Remove this demo job posting from localStorage?</p>
        <div className="flex-between">
          <Button variant="ghost" onClick={() => setConfirmDeleteId(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              deleteCustomJob(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
          >
            Remove
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
