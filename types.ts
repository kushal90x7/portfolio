
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  imageUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  badgeCount?: string;
}
