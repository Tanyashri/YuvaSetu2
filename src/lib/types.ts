export type Role = 'student' | 'employer' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  password?: string; // Included for mock auth, would not exist in a real app
  role: Role;
  avatarUrl: string;
  company?: string; // For employers
  // For students
  skills?: string[];
  bio?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;
};

export type Job = {
  id: string;
  title: string;
  employerId: string;
  description: string;
  requiredSkills: string[];
};

export type ApplicationStatus =
  | 'applied'
  | 'suggested'
  | 'shortlisted'
  | 'rejected';

export type Application = {
  id: string;
  jobId: string;
  studentId: string;
  status: ApplicationStatus;
  aiSuggestionScore?: number;
  coverLetter?: string;
};
