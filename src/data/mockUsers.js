// Sample/demo user personas, testimonials, and platform stats for frontend demonstration only.

export const demoRoleProfiles = {
  student: {
    id: 'usr-student-1',
    name: 'Ananya Sharma (Demo)',
    email: 'ananya.demo@yuvasetu.in',
    role: 'student',
    roleLabel: 'Student',
    headline: 'B.Tech CSE Final Year | React & UI/UX Enthusiast',
    location: 'Pune, Maharashtra',
    phone: '+91 98765 00101',
    college: 'Sample Institute of Technology, Pune',
    experience: 'Fresher (2 Academic Projects)',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Figma', 'Git'],
    bio: 'Final-year Computer Science student exploring frontend internships and skill certifications.',
    profileCompletion: 85,
    resumeName: 'Ananya_Sharma_Demo_Resume.pdf'
  },
  'job-seeker': {
    id: 'usr-seeker-1',
    name: 'Rohan Verma (Demo)',
    email: 'rohan.demo@yuvasetu.in',
    role: 'job-seeker',
    roleLabel: 'Job Seeker',
    headline: 'Frontend Developer | 2 Years Experience in React & Web Apps',
    location: 'Bengaluru, Karnataka',
    phone: '+91 98765 00202',
    college: 'NIT Sample Campus',
    experience: '2 Years',
    skills: ['React.js', 'JavaScript', 'REST APIs', 'CSS Grid', 'Playwright'],
    bio: 'Product-minded frontend engineer seeking full-time roles in Indian SaaS and FinTech teams.',
    profileCompletion: 92,
    resumeName: 'Rohan_Verma_Frontend_Demo.pdf'
  },
  freelancer: {
    id: 'usr-freelancer-1',
    name: 'Kabir Mehta (Demo)',
    email: 'kabir.demo@yuvasetu.in',
    role: 'freelancer',
    roleLabel: 'Freelancer',
    headline: 'Independent UI/UX & React Consultant | 12+ Demo Projects',
    location: 'Mumbai, Maharashtra',
    phone: '+91 98765 00303',
    college: 'Self-Taught & Certified',
    experience: '3.5 Years Freelance',
    skills: ['React.js', 'Figma', 'Design Systems', 'Landing Pages', 'SEO'],
    bio: 'Helping Indian startups launch crisp web apps, SaaS dashboards, and conversion-focused storefronts.',
    profileCompletion: 95,
    hourlyRate: '₹1,200 / hr (Sample)',
    portfolioItems: [
      {
        id: 'port-1',
        title: 'D2C Handloom Storefront UI (Sample)',
        category: 'React + CSS',
        outcome: '42% faster mobile checkout flow (Demo)'
      },
      {
        id: 'port-2',
        title: 'GST Analytics Dashboard Kit (Sample)',
        category: 'Figma Design System',
        outcome: 'Adopted by 3 demo B2B teams'
      }
    ]
  },
  employer: {
    id: 'usr-employer-1',
    name: 'Priya Nair (Demo)',
    email: 'priya.hr@aaravcloud.demo',
    role: 'employer',
    roleLabel: 'Employer',
    headline: 'Talent Lead at Aarav Cloud Labs (Demo)',
    companyName: 'Aarav Cloud Labs (Demo)',
    location: 'Bengaluru, Karnataka',
    phone: '+91 98765 00404',
    skills: ['Campus Hiring', 'Tech Recruiting', 'Employer Branding'],
    bio: 'Hiring early-career engineers, interns, and specialist freelancers for cloud product teams.',
    profileCompletion: 90
  },
  admin: {
    id: 'usr-admin-1',
    name: 'Vikram Joshi (Demo Admin)',
    email: 'admin.demo@yuvasetu.in',
    role: 'admin',
    roleLabel: 'Admin (Demo)',
    headline: 'Platform Operations & Trust Moderator (Demo)',
    location: 'New Delhi, India',
    phone: '+91 98765 00505',
    skills: ['Moderation', 'Analytics', 'Quality Assurance'],
    bio: 'Demonstrating platform moderation, sample user management, and opportunity review workflows.',
    profileCompletion: 100
  }
};

export const mockPlatformUsers = [
  { id: 'usr-student-1', name: 'Ananya Sharma (Demo)', email: 'ananya.demo@yuvasetu.in', role: 'Student', city: 'Pune', status: 'Active', joined: '2026-10-12' },
  { id: 'usr-seeker-1', name: 'Rohan Verma (Demo)', email: 'rohan.demo@yuvasetu.in', role: 'Job Seeker', city: 'Bengaluru', status: 'Active', joined: '2026-09-28' },
  { id: 'usr-freelancer-1', name: 'Kabir Mehta (Demo)', email: 'kabir.demo@yuvasetu.in', role: 'Freelancer', city: 'Mumbai', status: 'Active', joined: '2026-08-19' },
  { id: 'usr-employer-1', name: 'Priya Nair (Demo)', email: 'priya.hr@aaravcloud.demo', role: 'Employer', city: 'Bengaluru', status: 'Verified (Demo)', joined: '2026-07-04' },
  { id: 'usr-student-2', name: 'Sneha Kulkarni (Demo)', email: 'sneha.demo@yuvasetu.in', role: 'Student', city: 'Nagpur', status: 'Active', joined: '2026-11-02' },
  { id: 'usr-employer-2', name: 'Arjun Kapoor (Demo)', email: 'arjun@navapay.demo', role: 'Employer', city: 'Pune', status: 'Pending Review', joined: '2026-11-29' }
];

export const mockTestimonials = [
  {
    id: 'test-1',
    name: 'Ananya S. (Sample Student)',
    role: 'B.Tech CSE, Pune',
    quote:
      'YuvaSetu brought internships, skill roadmaps, and portfolio-building freelance gigs into one clean dashboard. (Sample testimonial)'
  },
  {
    id: 'test-2',
    name: 'Rohan V. (Sample Job Seeker)',
    role: 'Frontend Developer, Bengaluru',
    quote:
      'Filtering roles by work type, salary range, and exact React skills made discovering relevant opportunities effortless. (Sample testimonial)'
  },
  {
    id: 'test-3',
    name: 'Priya N. (Sample Employer)',
    role: 'Talent Lead, Aarav Cloud Labs (Demo)',
    quote:
      'Posting demo roles and reviewing structured candidate profiles in one place saves hours every week. (Sample testimonial)'
  }
];

export const mockPlatformStats = [
  { label: 'Sample Opportunities', value: '1,250+', note: 'Demo dataset' },
  { label: 'Partner Startups (Demo)', value: '320+', note: 'Across 18 Indian cities' },
  { label: 'Skill Tracks', value: '45+', note: 'Curated roadmaps' },
  { label: 'Student & Talent Profiles', value: '18,000+', note: 'Sample metrics' }
];
