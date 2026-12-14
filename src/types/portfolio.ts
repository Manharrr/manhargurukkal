export type ExperienceLevel = 'practical' | 'foundational';

export interface PersonalProfile {
  fullName: string;
  shortName: string;
  title: string;
  heroLabel: string;
  specialisation: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  currentCompany: string;
  currentPosition: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  resumeFilename: string;
  heroHeadline: string;
  heroDescription: string[];
  aboutParagraphs: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  isCurrent: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  university: string;
  college: string;
  duration: string;
  location: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  level: ExperienceLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  group: 'frontend' | 'backend' | 'ai-async' | 'cloud-tools';
  description: string;
  items: SkillItem[];
}

export interface ProjectSummary {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  projectType: 'Flagship Engineering' | 'Company Project' | 'Full-Stack Project' | 'Professional Contribution';
  status: string;
  shortDescription: string;
  highlights: string[];
  techStack: string[];
  hasCaseStudy: boolean;
  caseStudyPath?: string;
  githubUrl?: string;
  liveUrl?: string;
  confidentialityNote?: string;
  previewType: 'architecture-trackflow' | 'confidential-forme' | 'architecture-vperfume' | 'contribution-gawdee';
}

export interface ArchitectureBlock {
  id: string;
  title: string;
  summary: string;
  diagramKey: 'trackflow-topology' | 'trackflow-auth-rag' | 'forme-monorepo' | 'vperfume-system';
}

export interface CaseStudyDetail {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  projectType: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  roleAndResponsibilities: string[];
  techStack: { group: string; items: string[] }[];
  implementedVsPlanned?: {
    implementedFrontend: string[];
    plannedBackendAndProduction: string[];
  };
  architectureSections: ArchitectureBlock[];
  deepDiveSections: {
    heading: string;
    points: string[];
  }[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  screenshotNotice: string;
  learningOutcomes: string[];
  confidentialityNotice?: string;
  relatedSlugs: string[];
}

export interface EngineeringNoteTopic {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  status: 'Upcoming';
}
