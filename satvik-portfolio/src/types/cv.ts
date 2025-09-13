export interface Owner {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  github: string;
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  dates: string;
  location: string;
  notes: string[];
}

export interface Project {
  id: string;
  title: string;
  dates: string;
  description: string;
  tech: string[];
  live?: string;
  thumbnail: string;
  previewVideo?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  dates: string;
  location: string;
  bullets: string[];
}

export interface Role {
  id: string;
  title: string;
  organization: string;
  dates: string;
  notes: string[];
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  databases: string[];
  cloud_devops: string[];
}

export interface Links {
  email: string;
  linkedin: string;
  portfolio: string;
  github: string;
  live_aether: string;
}

export interface CVData {
  owner: Owner;
  education: Education[];
  projects: Project[];
  experience: Experience[];
  roles: Role[];
  skills: Skills;
  links: Links;
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  type: 'personal' | 'work' | 'guest';
}