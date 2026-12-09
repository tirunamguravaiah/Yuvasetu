// Clearly labeled sample/demo data for Companies, Events, and Skill Syllabi (frontend only).

export const mockCompanies = [
  {
    slug: 'aarav-cloud-labs',
    name: 'Aarav Cloud Labs (Demo)',
    industry: 'Cloud & SaaS',
    size: '50-120 employees (Sample)',
    headquarters: 'Bengaluru, Karnataka',
    about: 'Sample cloud engineering startup building developer observability and SaaS workflow tools for Indian teams.'
  },
  {
    slug: 'navapay-fintech',
    name: 'NavaPay FinTech (Demo)',
    industry: 'FinTech & Payments',
    size: '120-250 employees (Sample)',
    headquarters: 'Pune, Maharashtra',
    about: 'Sample digital payments and merchant analytics company serving SMEs across western India.'
  },
  {
    slug: 'kalastudio-digital',
    name: 'KalaStudio Digital (Demo)',
    industry: 'Design & EdTech',
    size: '25-60 employees (Sample)',
    headquarters: 'Remote (India)',
    about: 'Sample product design studio crafting accessible mobile-first interfaces for creator and education apps.'
  },
  {
    slug: 'vistara-commerce',
    name: 'Vistara Commerce (Demo)',
    industry: 'E-Commerce & Analytics',
    size: '200-500 employees (Sample)',
    headquarters: 'Gurugram, Haryana',
    about: 'Sample retail technology platform helping regional brands scale online storefronts and supply insights.'
  },
  {
    slug: 'meghinfra-systems',
    name: 'MeghInfra Systems (Demo)',
    industry: 'Cloud Infrastructure',
    size: '80-150 employees (Sample)',
    headquarters: 'Hyderabad, Telangana',
    about: 'Sample DevOps and cloud security firm supporting enterprise Kubernetes and CI/CD pipelines.'
  },
  {
    slug: 'swadeshicraft-brands',
    name: 'SwadeshiCraft Brands (Demo)',
    industry: 'D2C & Marketing',
    size: '30-80 employees (Sample)',
    headquarters: 'Mumbai, Maharashtra',
    about: 'Sample D2C consumer brand collective promoting artisanal Indian products online.'
  }
];

export const mockEvents = [
  {
    id: 'evt-501',
    title: 'React & Frontend Architecture Workshop (Sample)',
    organizer: 'YuvaSetu Campus Circle (Demo)',
    date: '2026-12-20',
    time: '11:00 AM IST',
    mode: 'Online Webinar',
    category: 'Workshop',
    spots: '180 seats (Demo)',
    description: 'Live walkthrough of component composition, React Router patterns, and portfolio-ready UI craft.'
  },
  {
    id: 'evt-502',
    title: 'Winter Campus Internship Drive (Sample)',
    organizer: 'Aarav Cloud Labs & Partners (Demo)',
    date: '2026-12-27',
    time: '10:00 AM IST',
    mode: 'Virtual Drive',
    category: 'Hiring Drive',
    spots: '250 seats (Demo)',
    description: 'Simulated campus hiring showcase covering resume reviews, project demos, and Q&A with mentors.'
  },
  {
    id: 'evt-503',
    title: 'Freelance Pricing & Proposal Clinic (Sample)',
    organizer: 'KalaStudio Digital (Demo)',
    date: '2027-01-04',
    time: '04:00 PM IST',
    mode: 'Online Session',
    category: 'Career Clinic',
    spots: '120 seats (Demo)',
    description: 'Learn how to scope deliverables, set fair INR milestones, and present case studies to startups.'
  },
  {
    id: 'evt-504',
    title: 'Build for Bharat 48-Hour UI Hackathon (Sample)',
    organizer: 'YuvaSetu Community (Demo)',
    date: '2027-01-16',
    time: '09:00 AM IST',
    mode: 'Hybrid (Pune & Online)',
    category: 'Hackathon',
    spots: '400 seats (Demo)',
    description: 'Weekend product-building challenge focused on accessible tools for Indian students and small businesses.'
  }
];

export function getSkillSyllabus(skill) {
  return [
    `Foundations of ${skill.title}`,
    `Core concepts: ${skill.skillsCovered[0] || 'Fundamentals'}`,
    `Hands-on practice: ${skill.skillsCovered[1] || 'Guided lab'}`,
    `Applied mini-project using ${skill.skillsCovered[2] || 'real scenarios'}`,
    `Review, portfolio checklist & ${skill.skillsCovered[3] || 'next steps'}`
  ];
}
