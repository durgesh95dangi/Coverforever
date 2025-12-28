
export interface UserProfile {
  uid: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  title: string;
  location: string;
  hourlyRate: number;
  skills: string[];
  experienceSummary: string;
  links: {
    portfolio: string;
    github: string;
    linkedin: string;
  };
  createdAt?: any;
  updatedAt?: any;
}

export interface Project {
  id: string;
  userId: string;
  projectName: string;
  description: string;
  link: string;
  techStack: string[];
  role: string;
  results: string;
  duration: string;
  createdAt: number;
  updatedAt?: number;
}

export interface Award {
  id: string;
  userId: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  createdAt: number;
}

export interface GeneratedLetter {
  id: string;
  userId: string;
  jobDescription: string;
  generatedText: string;
  tone: 'formal' | 'friendly' | 'confident';
  length: 'short' | 'medium';
  platform: string;
  selectedProjectIds: string[];
  isSaved: boolean;
  isSubmitted: boolean;
  jobTitle?: string;
  createdAt: number;
  updatedAt?: number;
}

export interface GenerateLetterRequest {
  jobDescription: string;
  tone: 'formal' | 'friendly' | 'confident';
  length: 'short' | 'medium';
  platform: string;
}
