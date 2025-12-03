import { Users, Video, MessageCircle, Briefcase, FolderOpen, TrendingUp, PlayCircle, Search } from 'lucide-react';

const benefits = [
  {
    icon: Users,
    title: 'Structured Cohort Learning',
    description: 'Learn alongside motivated peers in a structured, deadline-driven environment that keeps you accountable.'
  },
  {
    icon: Video,
    title: 'Live Mentor Support',
    description: 'Get real-time guidance from industry experts during live sessions. Ask questions, get clarity, grow faster.'
  },
  {
    icon: MessageCircle,
    title: 'In-Class Feedback',
    description: 'Receive personalized feedback on your work during live sessions. Improve with every iteration.'
  },
  {
    icon: FolderOpen,
    title: 'Real-World Projects',
    description: 'Build production-ready projects that showcase your skills and strengthen your portfolio.'
  },
  {
    icon: Users,
    title: 'Community + Peer Interaction',
    description: 'Join a vibrant community of learners. Collaborate, network, and build lasting professional relationships.'
  },
  {
    icon: Briefcase,
    title: 'Placement Support',
    description: 'Resume reviews, mock interviews, and direct connections with 200+ hiring partners to land your dream job.'
  },
  {
    icon: PlayCircle,
    title: 'Recordings Provided',
    description: 'Access lifetime recordings of all live sessions. Revisit concepts anytime, learn at your own pace.'
  },
  {
    icon: Search,
    title: 'SEO-Optimized Course Pages',
    description: 'Every course has dedicated SEO-optimized pages with detailed curriculum, FAQs, and learning outcomes.'
  }
];

export function BenefitsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] mb-4">
            Why Choose Cohort-Based Learning?
          </h2>
          <p className="text-[#6C6C6C] max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Experience the power of learning together. Our cohort model combines structure, 
            community, and expert guidance for maximum impact.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="bg-[#F8F8F8] rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-[#F6861D] bg-opacity-10 flex items-center justify-center mb-4">
                  <Icon className="text-[#F6861D]" size={24} />
                </div>
                <h3 className="text-[#1A1A1A] mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>
                  {benefit.title}
                </h3>
                <p className="text-[#6C6C6C]" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a 
            href="/apply"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#1A1A1A] text-white rounded-lg hover:bg-[#F6861D] transition-colors shadow-md"
          >
            Start Your Learning Journey
          </a>
        </div>
      </div>
    </section>
  );
}
