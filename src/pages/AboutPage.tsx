import { AboutSection } from '../components/AboutSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

export function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#F6861D] to-[#e57810] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">
            About CourseCraft Studios
          </h1>
          <p style={{ fontSize: '18px', lineHeight: '1.7' }} className="max-w-2xl mx-auto">
            We're on a mission to empower the next generation of digital professionals through 
            world-class cohort-based learning experiences.
          </p>
        </div>
      </section>

      {/* About Content */}
      <AboutSection />

      {/* Our Story */}
      <section className="bg-[#F8F8F8] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[#1A1A1A] text-center mb-8">
              Our Story
            </h2>
            <div className="space-y-6 text-[#6C6C6C]" style={{ fontSize: '17px', lineHeight: '1.8' }}>
              <p>
                CourseCraft Studios was founded in 2020 with a simple belief: traditional education doesn't prepare 
                professionals for the rapidly evolving digital landscape. We saw talented individuals struggling to 
                break into tech, design, and marketing roles because they lacked practical, industry-relevant skills.
              </p>
              <p>
                We created a new model of learning - cohort-based, live, and mentor-led. Our approach combines the 
                structure and accountability of traditional education with the flexibility and practicality of modern 
                online learning. Students don't just watch videos - they build real projects, receive personalized 
                feedback, and learn alongside motivated peers.
              </p>
              <p>
                Today, we've trained over 5000 students and helped 92% of them successfully transition into their 
                dream careers. Our alumni work at companies like Google, Microsoft, Flipkart, and hundreds of 
                innovative startups. But what makes us proudest is the thriving community of learners who continue 
                to support and inspire each other long after their courses end.
              </p>
              <p>
                We're just getting started. Our vision is to become the world's most trusted platform for 
                cohort-based professional education, empowering millions to unlock their potential and craft 
                successful careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[#1A1A1A] text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
                <span style={{ fontSize: '32px' }}>🎯</span>
              </div>
              <h3 className="text-[#1A1A1A] mb-3" style={{ fontSize: '20px', fontWeight: 600 }}>
                Impact-Driven
              </h3>
              <p className="text-[#6C6C6C]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                We measure success by the careers we transform and the lives we impact, not by vanity metrics.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
                <span style={{ fontSize: '32px' }}>🤝</span>
              </div>
              <h3 className="text-[#1A1A1A] mb-3" style={{ fontSize: '20px', fontWeight: 600 }}>
                Community First
              </h3>
              <p className="text-[#6C6C6C]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                Learning is better together. We foster supportive communities where students grow together.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#F6861D] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
                <span style={{ fontSize: '32px' }}>⚡</span>
              </div>
              <h3 className="text-[#1A1A1A] mb-3" style={{ fontSize: '20px', fontWeight: 600 }}>
                Excellence
              </h3>
              <p className="text-[#6C6C6C]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                We're committed to delivering world-class education with the highest standards of quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
