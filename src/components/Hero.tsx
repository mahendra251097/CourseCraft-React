import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Users, Award, Briefcase } from 'lucide-react';

export function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F8F8F8] rounded-full mb-6">
              <Award size={16} className="text-[#F6861D]" />
              <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                Trusted by 5000+ Students
              </span>
            </div>
            
            <h1 className="text-[#1A1A1A] mb-6">
              Crafting Careers Through Cohort-Based Live Learning
            </h1>
            
            <p className="text-[#6C6C6C] mb-8 max-w-xl" style={{ fontSize: '18px' }}>
              Master industry-ready skills through guided live cohorts taught by expert mentors. 
              Build real projects, get personalized feedback, and launch your dream career.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a 
                href="/apply" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors shadow-md hover:shadow-lg"
              >
                Apply for the Next Cohort
                <ArrowRight size={20} />
              </a>
              <a 
                href="/courses" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1A1A1A] border-2 border-[#1A1A1A] rounded-lg hover:bg-[#F8F8F8] transition-colors"
              >
                View Courses
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Users size={20} className="text-[#F6861D]" />
                  <span style={{ fontSize: '24px', fontWeight: 600 }} className="text-[#1A1A1A]">
                    5000+
                  </span>
                </div>
                <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Students Trained</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Award size={20} className="text-[#F6861D]" />
                  <span style={{ fontSize: '24px', fontWeight: 600 }} className="text-[#1A1A1A]">
                    92%
                  </span>
                </div>
                <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Placement Rate</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase size={20} className="text-[#F6861D]" />
                  <span style={{ fontSize: '24px', fontWeight: 600 }} className="text-[#1A1A1A]">
                    200+
                  </span>
                </div>
                <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Hiring Partners</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1758612215020-842383aadb9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Students learning online"
                className="w-full h-auto"
              />
            </div>
            {/* Floating Card */}
            <div className="hidden lg:block absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Award className="text-[#F6861D]" size={24} />
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 600 }} className="text-[#1A1A1A] mb-1">
                    Industry Certified
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
                    Get verified certificates recognized by top companies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}