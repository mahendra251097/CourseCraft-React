import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-[#F6861D] flex items-center justify-center">
              <span className="text-white" style={{ fontSize: '20px', fontWeight: 700 }}>CC</span>
            </div>
            <span style={{ fontSize: '18px', fontWeight: 600 }} className="text-[#1A1A1A]">
              CourseCraft Studios
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors">
              Home
            </a>
            <a href="/courses" className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors">
              Courses
            </a>
            <a href="/about" className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors">
              About
            </a>
            <a 
              href="/apply" 
              className="px-6 py-2 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors shadow-sm"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#1A1A1A]"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <a 
                href="/" 
                className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a 
                href="/courses" 
                className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Courses
              </a>
              <a 
                href="/about" 
                className="text-[#1A1A1A] hover:text-[#F6861D] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="/apply" 
                className="px-6 py-2 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors text-center shadow-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
