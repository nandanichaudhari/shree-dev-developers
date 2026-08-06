import React, { useState } from 'react';
import { PROJECTS_DATA } from './data/projectsData';
import { Project, Plot } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { InteractiveMasterplan } from './components/InteractiveMasterplan';
import { WhyUsSection } from './components/WhyUsSection';
import { InvestmentBenefitsSection } from './components/InvestmentBenefitsSection';
import { CustomerTrustSection } from './components/CustomerTrustSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ContactCTASection } from './components/ContactCTASection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { VipSiteVisitModal } from './components/VipSiteVisitModal';
import { BrochureModal } from './components/BrochureModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { FloatingActions } from './components/FloatingActions';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Preloader } from './components/Preloader';
import { ScrollReveal } from './components/ScrollReveal';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function App() {
  const [projects] = useState<Project[]>(PROJECTS_DATA); // Full Project Portfolio
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingDefaultProject, setBookingDefaultProject] = useState<string>('');
  
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState<boolean>(false);
  const [brochureTargetProject, setBrochureTargetProject] = useState<Project | null>(null);

  // AI Assistant Drawer State
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Modal Triggers
  const handleOpenBookingModal = (projectName?: string) => {
    setBookingDefaultProject(projectName || '');
    setIsBookingModalOpen(true);
  };

  const handleOpenBrochureModal = (project: Project) => {
    setBrochureTargetProject(project);
    setIsBrochureModalOpen(true);
  };

  const handleNavigateToMasterplan = (projectId?: string) => {
    const el = document.getElementById('masterplan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReservePlot = (project: Project, plot: Plot) => {
    handleOpenBookingModal(`${project.title} - Plot #${plot.plotNumber}`);
    showToast(`Initiating reservation hold for Plot #${plot.plotNumber} in ${project.title}`);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#202020] relative font-sans selection:bg-[#C8A96A]/20 selection:text-[#1E4D3A]">
      
      {/* 0. Page Preloader & Scroll Progress Bar */}
      <Preloader />
      <ScrollProgressBar />

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#143528] text-[#F8F5EF] px-5 py-3 rounded-full border border-[#C8A96A] shadow-2xl flex items-center gap-2.5 animate-in fade-in duration-300">
          <Sparkles className="w-4 h-4 text-[#C8A96A] shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* 1. Header */}
      <Header
        onOpenBookingModal={handleOpenBookingModal}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* 2. Hero Section */}
      <Hero onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* 3. Featured Projects Section */}
      <section id="projects" className="py-20 md:py-24 bg-[#FCFBF8] relative border-t border-[#C8A96A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E4D3A]/10 text-[#1E4D3A] text-xs font-bold uppercase tracking-widest mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />
                <span>Premium Plot Portfolio</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#202020] tracking-tight">
                Featured Projects
              </h2>
              <p className="text-xs text-[#202020]/75 mt-2">
                Explore our handpicked collection of DTCP & RERA approved plot developments.
              </p>
              <div className="w-12 h-0.5 bg-[#C8A96A] mx-auto mt-4" />
            </div>
          </ScrollReveal>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, idx) => (
              <ScrollReveal key={project.id} direction="up" delay={0.15 * (idx + 1)}>
                <ProjectCard
                  project={project}
                  onSelectProject={(p) => setSelectedProjectModal(p)}
                  onBookSiteVisit={(projectName) => handleOpenBookingModal(projectName)}
                />
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Interactive Masterplan Explorer */}
      <ScrollReveal direction="up" delay={0.1}>
        <InteractiveMasterplan
          projects={projects}
          onReservePlot={handleReservePlot}
          onBookSiteVisit={handleOpenBookingModal}
        />
      </ScrollReveal>

      {/* 5. Why Choose Us Section */}
      <ScrollReveal direction="up" delay={0.1}>
        <WhyUsSection />
      </ScrollReveal>

      {/* 6. Investment Benefits Section */}
      <ScrollReveal direction="up" delay={0.1}>
        <InvestmentBenefitsSection />
      </ScrollReveal>

      {/* 7. Customer Trust Section */}
      <ScrollReveal direction="up" delay={0.1}>
        <CustomerTrustSection />
      </ScrollReveal>

      {/* 8. Investment FAQ Section */}
      <ScrollReveal direction="up" delay={0.1}>
        <FaqSection />
      </ScrollReveal>

      {/* 9. Direct Contact Form */}
      <ScrollReveal direction="up" delay={0.1}>
        <ContactSection />
      </ScrollReveal>

      {/* 9. Call To Action Banner */}
      <ScrollReveal direction="up" delay={0.1}>
        <ContactCTASection onOpenBookingModal={() => handleOpenBookingModal()} />
      </ScrollReveal>

      {/* 10. Footer */}
      <Footer />

      {/* Floating Action Buttons */}
      <FloatingActions
        onOpenBookingModal={() => handleOpenBookingModal()}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Modals & Drawers */}
      <AiAssistantDrawer
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onOpenBookingModal={(projectName) => handleOpenBookingModal(projectName)}
      />
      <ProjectModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
        onBookSiteVisit={(projName) => handleOpenBookingModal(projName)}
        onDownloadBrochure={(p) => handleOpenBrochureModal(p)}
        onNavigateToMasterplan={handleNavigateToMasterplan}
      />

      <VipSiteVisitModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        projects={projects}
        defaultProjectName={bookingDefaultProject}
      />

      <BrochureModal
        isOpen={isBrochureModalOpen}
        onClose={() => setIsBrochureModalOpen(false)}
        project={brochureTargetProject}
      />

    </div>
  );
}


