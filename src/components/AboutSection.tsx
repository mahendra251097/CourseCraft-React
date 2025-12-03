import { InstructorCard } from './InstructorCard';
import { instructors } from '../data/instructors';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] mb-4">
            A Learning Studio for Tomorrow's Creators
          </h2>
          <p className="text-[#6C6C6C] max-w-3xl mx-auto" style={{ fontSize: '18px', lineHeight: '1.7' }}>
            CourseCraft Studios is on a mission to empower individuals with industry-ready skills through 
            live cohort-based learning. We believe that learning alongside peers, guided by expert mentors, 
            and building real projects creates transformative educational experiences that lead to successful careers.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-[#F8F8F8] rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-3">
              <Users className="text-[#F6861D]" size={24} />
            </div>
            <p style={{ fontSize: '32px', fontWeight: 600 }} className="text-[#1A1A1A] mb-1">
              5000+
            </p>
            <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Students Trained</p>
          </div>

          <div className="bg-[#F8F8F8] rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-3">
              <Award className="text-[#F6861D]" size={24} />
            </div>
            <p style={{ fontSize: '32px', fontWeight: 600 }} className="text-[#1A1A1A] mb-1">
              92%
            </p>
            <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Placement Success</p>
          </div>

          <div className="bg-[#F8F8F8] rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-3">
              <Target className="text-[#F6861D]" size={24} />
            </div>
            <p style={{ fontSize: '32px', fontWeight: 600 }} className="text-[#1A1A1A] mb-1">
              15+
            </p>
            <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Industry Programs</p>
          </div>

          <div className="bg-[#F8F8F8] rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="text-[#F6861D]" size={24} />
            </div>
            <p style={{ fontSize: '32px', fontWeight: 600 }} className="text-[#1A1A1A] mb-1">
              4.8/5
            </p>
            <p className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Student Rating</p>
          </div>
        </div>

        {/* Instructors */}
        <div>
          <h3 className="text-[#1A1A1A] text-center mb-8">
            Meet Your Mentors
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructors.map(instructor => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-16 bg-gradient-to-br from-[#F6861D] to-[#e57810] rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="mb-4" style={{ fontSize: '28px', fontWeight: 600 }}>
            Our Mission
          </h3>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }} className="max-w-3xl mx-auto">
            To bridge the gap between traditional education and industry requirements by providing 
            high-quality, practical, and accessible learning experiences that empower individuals 
            to achieve their career goals.
          </p>
        </div>
      </div>
    </section>
  );
}
