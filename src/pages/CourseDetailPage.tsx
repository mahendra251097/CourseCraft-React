import { useEffect, useState } from 'react';
import { getCourseBySlug, Course } from '../data/courses';
import { Calendar, Clock, Tag, CheckCircle, ArrowRight } from 'lucide-react';
import { CTASection } from '../components/CTASection';

interface CourseDetailPageProps {
  slug: string;
}

export function CourseDetailPage({ slug }: CourseDetailPageProps) {
  const [course, setCourse] = useState<Course | undefined>(undefined);

  useEffect(() => {
    const foundCourse = getCourseBySlug(slug);
    setCourse(foundCourse);
  }, [slug]);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-[#1A1A1A] mb-4">Course Not Found</h2>
          <a href="/courses" className="text-[#F6861D] hover:underline">
            View All Courses
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* SEO Meta Section (visible for demonstration) */}
      <div className="bg-[#F8F8F8] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
            <p><strong>SEO Title:</strong> {course.metaTitle}</p>
            <p><strong>Meta Description:</strong> {course.metaDescription}</p>
            <p><strong>Keywords:</strong> {course.seoKeywords.join(', ')}</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#F6861D] to-[#e57810] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6" style={{ fontSize: '14px' }}>
              <a href="/courses" className="hover:underline opacity-90">Courses</a>
              <span>/</span>
              <span>{course.name}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-white bg-opacity-20 rounded-full" style={{ fontSize: '14px', fontWeight: 600 }}>
                <Tag size={14} />
                Live Cohort-Based
              </span>
              {course.category === 'hybrid' && (
                <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full" style={{ fontSize: '14px', fontWeight: 600 }}>
                  Hybrid Program
                </span>
              )}
            </div>

            <h1 className="mb-6">
              {course.name}
            </h1>

            <p style={{ fontSize: '20px', lineHeight: '1.7' }} className="mb-8">
              {course.longDescription}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                <span>Starts {course.nextBatchDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag size={20} />
                <span>{course.price}</span>
              </div>
            </div>

            <a 
              href="/apply"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#F6861D] rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              style={{ fontWeight: 600 }}
            >
              Apply for Next Cohort
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Key Highlights */}
              <div className="mb-12">
                <h2 className="text-[#1A1A1A] mb-6">
                  Key Highlights
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-[#28A745] flex-shrink-0 mt-1" size={20} />
                      <span className="text-[#1A1A1A]">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <div className="mb-12">
                <h2 className="text-[#1A1A1A] mb-6">
                  What You'll Learn
                </h2>
                <div className="space-y-3">
                  {course.curriculum.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-4 bg-[#F8F8F8] rounded-lg"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                        <span className="text-[#F6861D]" style={{ fontWeight: 600 }}>
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-[#1A1A1A]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course FAQs */}
              <div>
                <h2 className="text-[#1A1A1A] mb-6">
                  Course FAQ
                </h2>
                <div className="space-y-4">
                  <div className="bg-[#F8F8F8] rounded-lg p-6">
                    <h3 style={{ fontSize: '16px', fontWeight: 600 }} className="text-[#1A1A1A] mb-2">
                      Who is this course for?
                    </h3>
                    <p className="text-[#6C6C6C]" style={{ fontSize: '15px' }}>
                      This course is perfect for beginners, career switchers, and professionals looking to upskill in {course.name.toLowerCase()}.
                    </p>
                  </div>
                  <div className="bg-[#F8F8F8] rounded-lg p-6">
                    <h3 style={{ fontSize: '16px', fontWeight: 600 }} className="text-[#1A1A1A] mb-2">
                      Do I need prior experience?
                    </h3>
                    <p className="text-[#6C6C6C]" style={{ fontSize: '15px' }}>
                      No prior experience required. Our curriculum starts from fundamentals and progresses to advanced concepts.
                    </p>
                  </div>
                  <div className="bg-[#F8F8F8] rounded-lg p-6">
                    <h3 style={{ fontSize: '16px', fontWeight: 600 }} className="text-[#1A1A1A] mb-2">
                      What's the time commitment?
                    </h3>
                    <p className="text-[#6C6C6C]" style={{ fontSize: '15px' }}>
                      Expect 10-15 hours per week including live sessions, assignments, and projects.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                {/* Course Card */}
                <div className="bg-white border-2 border-[#F6861D] rounded-xl p-6 mb-6">
                  <h3 className="text-[#1A1A1A] mb-4">
                    Course Details
                  </h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                      <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Duration</span>
                      <span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{course.duration}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                      <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Next Batch</span>
                      <span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>{course.nextBatchDate}</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                      <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Course Fee</span>
                      <span className="text-[#1A1A1A]" style={{ fontSize: '24px', fontWeight: 600 }}>{course.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#6C6C6C]" style={{ fontSize: '14px' }}>Format</span>
                      <span className="text-[#1A1A1A]" style={{ fontWeight: 600 }}>Live Online</span>
                    </div>
                  </div>
                  <a 
                    href="/apply"
                    className="block w-full text-center px-6 py-3 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors shadow-md"
                  >
                    Apply Now
                  </a>
                </div>

                {/* What's Included */}
                <div className="bg-[#F8F8F8] rounded-xl p-6">
                  <h3 className="text-[#1A1A1A] mb-4" style={{ fontSize: '18px', fontWeight: 600 }}>
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Live cohort-based classes
                    </li>
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Lifetime access to recordings
                    </li>
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Real-world projects
                    </li>
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Certificate of completion
                    </li>
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Placement assistance
                    </li>
                    <li className="flex items-center gap-2 text-[#1A1A1A]" style={{ fontSize: '14px' }}>
                      <CheckCircle size={16} className="text-[#28A745]" />
                      Community access
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <CTASection />
    </div>
  );
}