import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import JobCard from '../components/JobCard';
import InternshipCard from '../components/InternshipCard';
import ProjectCard from '../components/ProjectCard';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function SavedPage() {
  const { savedItems, allJobs, internships, projects } = useApp();
  const navigate = useNavigate();

  const savedJobs = allJobs.filter((j) => savedItems.includes(j.id));
  const savedInternships = internships.filter((i) => savedItems.includes(i.id));
  const savedProjects = projects.filter((p) => savedItems.includes(p.id));
  const total = savedJobs.length + savedInternships.length + savedProjects.length;

  return (
    <DashboardLayout
      title="Saved Opportunities"
      subtitle="Bookmarked jobs, internships, and freelance projects persisted in localStorage."
      badge={`Saved (${total})`}
    >
      {total === 0 ? (
        <EmptyState
          title="No saved opportunities yet"
          description="Click the bookmark icon on any job, internship, or freelance project to save it here."
          actionLabel="Explore Jobs"
          onAction={() => navigate('/jobs')}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {savedJobs.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Saved Jobs ({savedJobs.length})</h2>
              <div className="grid grid-2">
                {savedJobs.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
            </div>
          )}

          {savedInternships.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Saved Internships ({savedInternships.length})</h2>
              <div className="grid grid-2">
                {savedInternships.map((item) => <InternshipCard key={item.id} internship={item} />)}
              </div>
            </div>
          )}

          {savedProjects.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Saved Freelance Projects ({savedProjects.length})</h2>
              <div className="grid grid-2">
                {savedProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
