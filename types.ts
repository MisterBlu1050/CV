
export interface ContactInfo {
  name: string;
  address: string[];
  phone: string;
  email: string;
  linkedin: string;
  instagram: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  duration?: string;
  location: string;
  description: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Language {
    name: string;
    level: string;
}

export interface ResumeData {
  contact: ContactInfo;
  keySkills: string[];
  languages: Language[];
  education: Education[];
  experience: Experience[];
  diploma: string;
}

export interface MatchResult {
    score: number;
    feedback: string;
}
