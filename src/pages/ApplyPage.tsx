import { ApplyForm } from '../components/ApplyForm';
import { CheckCircle } from 'lucide-react';

export function ApplyPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#F6861D] to-[#e57810] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">
            Apply for the Next Cohort
          </h1>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }} className="max-w-2xl mx-auto">
            Take the first step towards transforming your career. Fill out the application form below, 
            and our admissions team will get back to you within 24-48 hours.
          </p>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-16 md:py-20 bg-[#F8F8F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* What to Expect */}
          <div className="bg-white rounded-xl p-6 md:p-8 mb-8 shadow-sm">
            <h3 className="text-[#1A1A1A] mb-4">
              What Happens Next?
            </h3>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#F6861D]" style={{ fontWeight: 600 }}>1</span>
                </div>
                <div>
                  <p style={{ fontWeight: 600 }} className="text-[#1A1A1A] mb-1" style={{ fontSize: '15px' }}>
                    Submit Application
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
                    Fill out the form with your details and goals
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#F6861D]" style={{ fontWeight: 600 }}>2</span>
                </div>
                <div>
                  <p style={{ fontWeight: 600 }} className="text-[#1A1A1A] mb-1" style={{ fontSize: '15px' }}>
                    Team Reviews
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
                    Our team evaluates your application
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#F6861D]" style={{ fontWeight: 600 }}>3</span>
                </div>
                <div>
                  <p style={{ fontWeight: 600 }} className="text-[#1A1A1A] mb-1" style={{ fontSize: '15px' }}>
                    Get Confirmation
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
                    Receive enrollment details via email
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <ApplyForm />

          {/* Benefits Reminder */}
          <div className="mt-8 bg-white rounded-xl p-6 md:p-8 shadow-sm">
            <h3 className="text-[#1A1A1A] mb-4">
              Why Students Choose CourseCraft
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  92% placement success rate
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  Industry expert mentors
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  Live cohort-based learning
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  Lifetime access to content
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  Real-world project portfolio
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={18} />
                <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  Vibrant learning community
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
