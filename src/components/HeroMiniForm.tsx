import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function HeroMiniForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return;
    }

    // Simulate submission
    setIsSubmitted(true);
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center gap-2 px-4 py-3 bg-[#28A745] bg-opacity-10 border border-[#28A745] rounded-lg">
        <CheckCircle className="text-[#28A745]" size={20} />
        <span className="text-[#28A745]" style={{ fontSize: '14px', fontWeight: 600 }}>
          Thanks! We'll be in touch soon.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <div className="flex gap-2">
        <div className="flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email to get started"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] focus:border-transparent"
            style={{ fontSize: '14px' }}
          />
          {error && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>
              {error}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-[#1A1A1A] text-white rounded-lg hover:bg-[#F6861D] transition-colors flex items-center gap-2 flex-shrink-0"
        >
          <span className="hidden sm:inline">Get Info</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </form>
  );
}
