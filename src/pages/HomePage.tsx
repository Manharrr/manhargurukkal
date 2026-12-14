import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { HeroSection } from '../components/sections/HeroSection';
import { NotesSection } from '../components/sections/NotesSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { useDocumentMeta } from '../utils/meta';

interface HomePageProps {
  onOpenResume: () => void;
}

export function HomePage({ onOpenResume }: HomePageProps) {
  const location = useLocation();

  useDocumentMeta({
    title: 'Manhar Gurukkal CK — Full-Stack Developer | Python, Django, React & AI',
    description:
      'Full-Stack Developer specialising in Python, Django, React, Next.js, multi-tenant SaaS architecture, REST APIs, and AI-powered applications. Explore my professional experience and engineering projects.',
    path: '/',
  });

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      }
    }
  }, [location.hash]);

  return (
    <>
      <HeroSection onOpenResume={onOpenResume} />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <NotesSection />
      <ContactSection />
    </>
  );
}
