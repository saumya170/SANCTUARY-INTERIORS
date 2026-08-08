import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { StatsBand } from './components/StatsBand';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { InspirationGallery } from './components/InspirationGallery';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { StyleQuizModal } from './components/StyleQuizModal';
import { StoryModal } from './components/StoryModal';
import { AdminBookingsModal } from './components/AdminBookingsModal';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isStyleQuizOpen, setIsStyleQuizOpen] = useState(false);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
  const [isAdminBookingsOpen, setIsAdminBookingsOpen] = useState(false);
  const [consultationService, setConsultationService] = useState('');
  const [consultationProjectTitle, setConsultationProjectTitle] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  // Track active scroll section for navbar highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'process', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreProjects = () => {
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForConsultation = (serviceTitle: string) => {
    setConsultationService(serviceTitle);
    scrollToContact();
  };

  const handleStartSimilarProject = (projectTitle: string) => {
    setConsultationProjectTitle(projectTitle);
    scrollToContact();
  };

  const handleBookConsultationWithStyle = (styleName: string) => {
    setConsultationService(`Style Consultation (${styleName})`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A] font-sans antialiased selection:bg-[#C5A27D] selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onBookConsultation={scrollToContact}
        onOpenAdminBookings={() => setIsAdminBookingsOpen(true)}
      />

      {/* Main Page Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onExploreProjects={handleExploreProjects}
          onBookConsultation={scrollToContact}
          onOpenStyleQuiz={() => setIsStyleQuizOpen(true)}
        />

        {/* About Section */}
        <AboutSection onOpenStory={() => setIsStoryModalOpen(true)} />

        {/* Stats Band */}
        <StatsBand />

        {/* Services Section */}
        <ServicesSection
          onSelectServiceForConsultation={handleSelectServiceForConsultation}
        />

        {/* Selected Projects Portfolio */}
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* Workflow Methodology */}
        <ProcessSection />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Inspiration & Instagram Gallery */}
        <InspirationGallery />

        {/* Client Reviews */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Contact Form Section */}
        <ContactSection
          initialService={consultationService}
          initialProject={consultationProjectTitle}
          onOpenAdminBookings={() => setIsAdminBookingsOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilarProject={handleStartSimilarProject}
      />

      <StyleQuizModal
        isOpen={isStyleQuizOpen}
        onClose={() => setIsStyleQuizOpen(false)}
        onBookConsultationWithStyle={handleBookConsultationWithStyle}
      />

      <StoryModal
        isOpen={isStoryModalOpen}
        onClose={() => setIsStoryModalOpen(false)}
        onBookConsultation={scrollToContact}
      />

      <AdminBookingsModal
        isOpen={isAdminBookingsOpen}
        onClose={() => setIsAdminBookingsOpen(false)}
      />
    </div>
  );
}
