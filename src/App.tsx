import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProgramsSection } from './sections/ProgramsSection';
import { WhyUsSection } from './sections/WhyUsSection';
import { CoachesSection } from './sections/CoachesSection';
import { MembershipSection } from './sections/MembershipSection';
import { GallerySection } from './sections/GallerySection';
import { ScheduleSection } from './sections/ScheduleSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export function App() {
  return (
    <div className="app-shell">
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProgramsSection />
        <WhyUsSection />
        <CoachesSection />
        <MembershipSection />
        <GallerySection />
        <ScheduleSection />
        <ContactSection />
      </main>
      <FooterSection />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
