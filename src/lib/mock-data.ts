import type { User, Job, Application } from './types';

export const users: User[] = [
  {
    id: 'student-1',
    name: 'Aarav Sharma',
    email: 'student@test.com',
    password: 'password',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/101/100/100',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    bio: 'Passionate computer science student with a focus on full-stack web development. Eager to apply my skills in a real-world setting.',
    linkedinUrl: 'https://linkedin.com/in/aaravsharma',
    githubUrl: 'https://github.com/aaravsharma',
    resumeUrl: 'https://aaravsharma.dev/resume.pdf',
  },
  {
    id: 'student-2',
    name: 'Priya Patel',
    email: 'priya@test.com',
    password: 'password',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/102/100/100',
    skills: ['Python', 'Data Analysis', 'Pandas', 'SQL', 'Machine Learning'],
    bio: 'Data science enthusiast with a knack for finding stories in datasets. Proficient in Python and its data science libraries.',
    linkedinUrl: 'https://linkedin.com/in/priyapatel',
    githubUrl: 'https://github.com/priyapatel',
    resumeUrl: 'https://priyapatel.io/resume.pdf',
  },
  {
    id: 'student-3',
    name: 'Rohan Gupta',
    email: 'rohan@test.com',
    password: 'password',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/103/100/100',
    skills: ['JavaScript', 'HTML', 'CSS', 'Figma'],
    bio: 'Creative frontend developer and UI/UX aspirant. I love building beautiful and intuitive user interfaces.',
    linkedinUrl: 'https://linkedin.com/in/rohangupta',
    githubUrl: 'https://github.com/rohangupta',
    resumeUrl: 'https://rohan-designs.com/resume.pdf',
  },
  {
    id: 'employer-1',
    name: 'Vikram Singh',
    email: 'employer@test.com',
    password: 'password',
    role: 'employer',
    avatarUrl: 'https://picsum.photos/seed/201/100/100',
    company: 'InnovateTech',
  },
  {
    id: 'employer-2',
    name: 'Anjali Mehta',
    email: 'anjali@test.com',
    password: 'password',
    role: 'employer',
    avatarUrl: 'https://picsum.photos/seed/202/100/100',
    company: 'DataSolutions',
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@test.com',
    password: 'password',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/301/100/100',
  },
];

export const jobs: Job[] = [
  {
    id: 'job-1',
    title: 'Frontend Developer',
    employerId: 'employer-1',
    description:
      'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building the client-side of our web applications.',
    requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript', 'Next.js'],
  },
  {
    id: 'job-2',
    title: 'Data Analyst',
    employerId: 'employer-2',
    description:
      'Seeking a Data Analyst to interpret data, analyze results using statistical techniques, and provide ongoing reports.',
    requiredSkills: ['Python', 'Data Analysis', 'SQL', 'Tableau', 'Statistics'],
  },
  {
    id: 'job-3',
    title: 'UI/UX Designer',
    employerId: 'employer-1',
    description:
      'Join our creative team as a UI/UX Designer to design intuitive and engaging user experiences for our products.',
    requiredSkills: ['Figma', 'Sketch', 'User Research', 'Wireframing', 'Prototyping'],
  },
];

export const applications: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    studentId: 'student-1',
    status: 'applied',
    coverLetter: "I'm very interested in this frontend developer role and believe my React and Next.js skills would be a great asset to your team.",
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    studentId: 'student-2',
    status: 'shortlisted',
    coverLetter: "As a data science student, I've been working extensively with Python and SQL. This data analyst position aligns perfectly with my career goals.",
  },
    {
    id: 'app-3',
    jobId: 'job-3',
    studentId: 'student-3',
    status: 'applied',
    coverLetter: 'I am passionate about creating user-centric designs and have strong skills in Figma. I am excited about the opportunity to contribute to your team.',
  },
    {
    id: 'app-4',
    jobId: 'job-1',
    studentId: 'student-3',
    status: 'rejected',
    coverLetter: "While my main focus has been on design, I have a solid foundation in HTML, CSS, and JavaScript, and I'm eager to grow my frontend development skills.",
  },
];
