import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="bg-gradient-to-br from-[#F6861D] to-[#e57810] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="mb-4">
          Ready to Transform Your Career?
        </h2>
        <p style={{ fontSize: '18px', lineHeight: '1.7' }} className="max-w-2xl mx-auto mb-8">
          Join thousands of successful students who launched their dream careers through CourseCraft Studios. 
          Your journey starts here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/apply"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#F6861D] rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            style={{ fontWeight: 600 }}
          >
            Apply for Next Cohort
            <ArrowRight size={20} />
          </a>
          <a 
            href="/courses"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white hover:text-[#F6861D] transition-colors"
            style={{ fontWeight: 600 }}
          >
            Explore All Courses
          </a>
        </div>
      </div>
    </section>
  );
}
