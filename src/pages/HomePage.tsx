import { Hero } from '../components/Hero';
import { CoursesGrid } from '../components/CoursesGrid';
import { BenefitsSection } from '../components/BenefitsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

export function HomePage() {
  return (
    <div>
      <Hero />
      <CoursesGrid showAll={false} />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}