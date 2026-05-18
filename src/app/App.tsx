import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { UniversityPartners } from './components/UniversityPartners';
import { FeaturesSection } from './components/FeaturesSection';
import { PopularCourses } from './components/PopularCourses';
import { ScholarshipsSection } from './components/ScholarshipsSection';
import { AIAssistantCTA } from './components/AIAssistantCTA';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <UniversityPartners />
      <FeaturesSection />
      <PopularCourses />
      <ScholarshipsSection />
      {/* <AIAssistantCTA /> */}
      <Testimonials />
      <Footer />
    </div>
  );
}