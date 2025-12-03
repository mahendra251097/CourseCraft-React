import { Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#1E1E1E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#F6861D] flex items-center justify-center">
                <span style={{ fontSize: '20px', fontWeight: 700 }}>CC</span>
              </div>
              <span style={{ fontSize: '16px', fontWeight: 600 }}>
                CourseCraft Studios
              </span>
            </div>
            <p className="text-gray-400 mb-4" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Empowering careers through cohort-based live learning. Join 5000+ students who transformed their future.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[#F6861D] transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[#F6861D] transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[#F6861D] transition-colors"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Courses */}
          <div>
            <h4 className="mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Courses
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/course/ui-ux-design" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="/course/full-stack-development" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  Full Stack Development
                </a>
              </li>
              <li>
                <a href="/course/digital-marketing" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="/courses" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  View All Courses
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  About Us
                </a>
              </li>
              <li>
                <a href="/apply" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  Apply Now
                </a>
              </li>
              <li>
                <a href="mailto:hello@coursecraft.com" className="text-gray-400 hover:text-[#F6861D] transition-colors" style={{ fontSize: '14px' }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>
              Stay Updated
            </h4>
            <p className="text-gray-400 mb-4" style={{ fontSize: '14px' }}>
              Get course updates and learning tips directly to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-2 bg-white bg-opacity-10 border border-gray-600 rounded-lg focus:outline-none focus:border-[#F6861D] text-white placeholder-gray-500"
                style={{ fontSize: '14px' }}
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors"
              >
                Subscribe
              </button>
              {isSubscribed && (
                <p className="text-[#28A745]" style={{ fontSize: '13px' }}>
                  ✓ Subscribed successfully!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid sm:grid-cols-3 gap-4 text-gray-400">
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-[#F6861D]" />
              <a href="mailto:hello@coursecraft.com" className="hover:text-white transition-colors" style={{ fontSize: '14px' }}>
                hello@coursecraft.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-[#F6861D]" />
              <a href="tel:+919876543210" className="hover:text-white transition-colors" style={{ fontSize: '14px' }}>
                +91 98765 43210
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#F6861D]" />
              <span style={{ fontSize: '14px' }}>
                Bangalore, India
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400" style={{ fontSize: '14px' }}>
            © 2025 CourseCraft Studios. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="text-gray-400 hover:text-white transition-colors" style={{ fontSize: '14px' }}>
              Privacy Policy
            </a>
            <a href="/terms" className="text-gray-400 hover:text-white transition-colors" style={{ fontSize: '14px' }}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
