import { CoursesGrid } from '../components/CoursesGrid';
import { CTASection } from '../components/CTASection';

export function CoursesPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#F6861D] to-[#e57810] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">
            Explore Our Courses
          </h1>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }} className="max-w-2xl mx-auto">
            Choose from our comprehensive range of cohort-based programs designed to 
            transform you into an industry-ready professional.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <CoursesGrid showAll={true} />
      
      {/* CTA Section */}
      <CTASection />
    </div>
  );
}