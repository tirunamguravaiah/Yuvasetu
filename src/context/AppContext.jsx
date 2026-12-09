import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockJobs } from '../data/mockJobs';
import { mockInternships } from '../data/mockInternships';
import { mockProjects } from '../data/mockProjects';
import { demoRoleProfiles, mockPlatformUsers } from '../data/mockUsers';

const AppContext = createContext(null);

const initialApplications = [
  {
    id: 'app-demo-1',
    itemId: 'job-101',
    type: 'job',
    title: 'Frontend React Developer (Sample)',
    organization: 'Aarav Cloud Labs (Demo)',
    appliedAt: '2026-12-01',
    status: 'Under Review',
    note: 'Demo application submitted via YuvaSetu.'
  },
  {
    id: 'app-demo-2',
    itemId: 'intern-201',
    type: 'internship',
    title: 'React.js Frontend Intern (Sample)',
    organization: 'Aarav Cloud Labs (Demo)',
    appliedAt: '2026-12-03',
    status: 'Shortlisted',
    note: 'Portfolio link attached (Demo).'
  }
];

const initialNotifications = [
  {
    id: 'notif-1',
    title: 'Welcome to YuvaSetu (Demo Mode)',
    message: 'All listings, profiles, and dashboards use local sample data stored in your browser.',
    time: 'Just now',
    read: false,
    type: 'info'
  },
  {
    id: 'notif-2',
    title: 'Application Shortlisted (Sample)',
    message: 'Your demo application for React.js Frontend Intern was marked Shortlisted.',
    time: '2 hours ago',
    read: false,
    type: 'success'
  },
  {
    id: 'notif-3',
    title: 'New Skill Track Available',
    message: 'Explore "Modern React.js & Frontend Architecture" in Skills & Learning.',
    time: '1 day ago',
    read: true,
    type: 'info'
  }
];

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useLocalStorage('yuvasetu_demo_user', demoRoleProfiles.student);
  const [isDemoSignedIn, setIsDemoSignedIn] = useLocalStorage('yuvasetu_demo_signed_in', true);
  const [savedItems, setSavedItems] = useLocalStorage('yuvasetu_saved_items', ['job-101', 'intern-202', 'proj-301']);
  const [applications, setApplications] = useLocalStorage('yuvasetu_applications', initialApplications);
  const [customJobs, setCustomJobs] = useLocalStorage('yuvasetu_custom_jobs', []);
  const [enrolledSkills, setEnrolledSkills] = useLocalStorage('yuvasetu_enrolled_skills', ['skill-401']);
  const [skillProgress, setSkillProgress] = useLocalStorage('yuvasetu_skill_progress', { 'skill-401': [0, 1] });
  const [rsvpEvents, setRsvpEvents] = useLocalStorage('yuvasetu_rsvp_events', ['evt-501']);
  const [notifications, setNotifications] = useLocalStorage('yuvasetu_notifications', initialNotifications);
  const [adminUsers, setAdminUsers] = useLocalStorage('yuvasetu_admin_users', mockPlatformUsers);
  const [moderatedIds, setModeratedIds] = useLocalStorage('yuvasetu_moderated_ids', {});
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushNotification = useCallback(
    (title, message, type = 'info') => {
      const entry = {
        id: `notif-${Date.now()}`,
        title,
        message,
        time: 'Just now',
        read: false,
        type
      };
      setNotifications((prev) => [entry, ...prev]);
    },
    [setNotifications]
  );

  const allJobs = useMemo(() => [...customJobs, ...mockJobs], [customJobs]);

  const toggleSaveItem = useCallback(
    (itemId, label = 'Opportunity') => {
      setSavedItems((prev) => {
        const exists = prev.includes(itemId);
        const next = exists ? prev.filter((id) => id !== itemId) : [itemId, ...prev];
        addToast(exists ? `Removed ${label} from saved` : `Saved ${label} to bookmarks`, exists ? 'info' : 'success');
        return next;
      });
    },
    [setSavedItems, addToast]
  );

  const applyToOpportunity = useCallback(
    ({ itemId, type, title, organization, note = '' }) => {
      const alreadyApplied = applications.some((app) => app.itemId === itemId);
      if (alreadyApplied) {
        addToast('You have already submitted a demo application for this listing', 'info');
        return false;
      }
      const newApp = {
        id: `app-${Date.now()}`,
        itemId,
        type,
        title,
        organization,
        appliedAt: new Date().toISOString().slice(0, 10),
        status: 'Submitted (Demo)',
        note: note || 'Submitted via YuvaSetu frontend demo.'
      };
      setApplications((prev) => [newApp, ...prev]);
      pushNotification('Demo Application Submitted', `Applied to ${title} at ${organization}.`, 'success');
      addToast(`Demo application submitted for "${title}"`, 'success');
      return true;
    },
    [applications, setApplications, pushNotification, addToast]
  );

  const withdrawApplication = useCallback(
    (appId) => {
      setApplications((prev) => prev.filter((a) => a.id !== appId));
      addToast('Demo application withdrawn', 'info');
    },
    [setApplications, addToast]
  );

  const updateApplicationStatus = useCallback(
    (appId, status) => {
      setApplications((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
      addToast(`Application status updated to ${status}`, 'info');
    },
    [setApplications, addToast]
  );

  const postNewJob = useCallback(
    (jobData) => {
      const created = {
        id: `job-custom-${Date.now()}`,
        postedDaysAgo: 0,
        featured: true,
        isDemo: true,
        ...jobData
      };
      setCustomJobs((prev) => [created, ...prev]);
      pushNotification('New Demo Job Posted', `"${created.title}" is now visible in Jobs & Employer Dashboard.`, 'success');
      addToast(`Posted demo job "${created.title}"`, 'success');
      return created;
    },
    [setCustomJobs, pushNotification, addToast]
  );

  const deleteCustomJob = useCallback(
    (jobId) => {
      setCustomJobs((prev) => prev.filter((j) => j.id !== jobId));
      addToast('Removed demo job posting', 'info');
    },
    [setCustomJobs, addToast]
  );

  const toggleEnrollSkill = useCallback(
    (skillId, title) => {
      setEnrolledSkills((prev) => {
        const exists = prev.includes(skillId);
        const next = exists ? prev.filter((id) => id !== skillId) : [...prev, skillId];
        addToast(exists ? `Unenrolled from ${title}` : `Enrolled in ${title} (Demo)`, exists ? 'info' : 'success');
        return next;
      });
    },
    [setEnrolledSkills, addToast]
  );

  const toggleSkillModule = useCallback(
    (skillId, moduleIndex) => {
      setSkillProgress((prev) => {
        const current = prev[skillId] || [];
        const exists = current.includes(moduleIndex);
        const updated = exists ? current.filter((i) => i !== moduleIndex) : [...current, moduleIndex];
        return { ...prev, [skillId]: updated };
      });
    },
    [setSkillProgress]
  );

  const toggleEventRsvp = useCallback(
    (eventId, title) => {
      setRsvpEvents((prev) => {
        const exists = prev.includes(eventId);
        const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
        addToast(exists ? `Cancelled RSVP for ${title}` : `RSVP confirmed for ${title} (Demo)`, exists ? 'info' : 'success');
        return next;
      });
    },
    [setRsvpEvents, addToast]
  );

  const switchDemoRole = useCallback(
    (roleKey) => {
      const profile = demoRoleProfiles[roleKey];
      if (!profile) return;
      setCurrentUser(profile);
      setIsDemoSignedIn(true);
      addToast(`Switched demo persona to ${profile.roleLabel}`, 'info');
    },
    [setCurrentUser, setIsDemoSignedIn, addToast]
  );

  const demoLogin = useCallback(
    ({ email, role = 'student', name }) => {
      const base = demoRoleProfiles[role] || demoRoleProfiles.student;
      setCurrentUser({
        ...base,
        email: email || base.email,
        name: name || base.name
      });
      setIsDemoSignedIn(true);
      addToast(`Signed in to demo ${base.roleLabel} account`, 'success');
    },
    [setCurrentUser, setIsDemoSignedIn, addToast]
  );

  const demoLogout = useCallback(() => {
    setIsDemoSignedIn(false);
    addToast('Signed out of demo session', 'info');
  }, [setIsDemoSignedIn, addToast]);

  const updateUserProfile = useCallback(
    (updates) => {
      setCurrentUser((prev) => ({
        ...prev,
        ...updates,
        profileCompletion: Math.min(100, Math.max(prev.profileCompletion || 80, 95))
      }));
      pushNotification('Profile Updated', 'Your local demo profile changes have been saved.', 'success');
      addToast('Profile updated in local demo state', 'success');
    },
    [setCurrentUser, pushNotification, addToast]
  );

  const markNotificationRead = useCallback(
    (id) => {
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    },
    [setNotifications]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'info');
  }, [setNotifications, addToast]);

  const toggleAdminUserStatus = useCallback(
    (userId) => {
      setAdminUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, status: u.status === 'Suspended (Demo)' ? 'Active' : 'Suspended (Demo)' }
            : u
        )
      );
      addToast('Updated demo user status', 'info');
    },
    [setAdminUsers, addToast]
  );

  const moderateOpportunity = useCallback(
    (id, decision) => {
      setModeratedIds((prev) => ({ ...prev, [id]: decision }));
      addToast(`Opportunity marked as ${decision} (Demo)`, decision === 'Approved' ? 'success' : 'info');
    },
    [setModeratedIds, addToast]
  );

  const resetAllDemoData = useCallback(() => {
    setCurrentUser(demoRoleProfiles.student);
    setIsDemoSignedIn(true);
    setSavedItems(['job-101', 'intern-202', 'proj-301']);
    setApplications(initialApplications);
    setCustomJobs([]);
    setEnrolledSkills(['skill-401']);
    setSkillProgress({ 'skill-401': [0, 1] });
    setRsvpEvents(['evt-501']);
    setNotifications(initialNotifications);
    setAdminUsers(mockPlatformUsers);
    setModeratedIds({});
    window.localStorage.removeItem('yuvasetu_resume_draft');
    addToast('All localStorage demo data reset to defaults', 'info');
  }, [
    setCurrentUser,
    setIsDemoSignedIn,
    setSavedItems,
    setApplications,
    setCustomJobs,
    setEnrolledSkills,
    setSkillProgress,
    setRsvpEvents,
    setNotifications,
    setAdminUsers,
    setModeratedIds,
    addToast
  ]);

  const value = {
    currentUser,
    isDemoSignedIn,
    savedItems,
    applications,
    allJobs,
    customJobs,
    internships: mockInternships,
    projects: mockProjects,
    enrolledSkills,
    skillProgress,
    rsvpEvents,
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
    toasts,
    adminUsers,
    moderatedIds,
    addToast,
    dismissToast,
    toggleSaveItem,
    applyToOpportunity,
    withdrawApplication,
    updateApplicationStatus,
    postNewJob,
    deleteCustomJob,
    toggleEnrollSkill,
    toggleSkillModule,
    toggleEventRsvp,
    switchDemoRole,
    demoLogin,
    demoLogout,
    updateUserProfile,
    markNotificationRead,
    markAllNotificationsRead,
    toggleAdminUserStatus,
    moderateOpportunity,
    resetAllDemoData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
