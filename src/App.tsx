import { Navbar } from './components/Navbar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';
import { ProgramsSection } from './sections/ProgramsSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { CoachesSection } from './sections/CoachesSection';
import { MembershipSection } from './sections/MembershipSection';
import { GallerySection } from './sections/GallerySection';
import { ScheduleSection } from './sections/ScheduleSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ProgramsSection />
        <PhilosophySection />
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
