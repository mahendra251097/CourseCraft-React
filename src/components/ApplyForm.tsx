import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { courses } from '../data/courses';

interface FormData {
  name: string;
  email: string;
  phone: string;
  course: string;
  batchTiming: string;
  careerGoal: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  course?: string;
  batchTiming?: string;
  careerGoal?: string;
}

export function ApplyForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    course: '',
    batchTiming: '',
    careerGoal: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Course validation
    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    // Batch timing validation
    if (!formData.batchTiming) {
      newErrors.batchTiming = 'Please select a batch timing';
    }

    // Career goal validation
    if (!formData.careerGoal.trim()) {
      newErrors.careerGoal = 'Please share your career goal';
    } else if (formData.careerGoal.trim().length < 10) {
      newErrors.careerGoal = 'Please provide more details (at least 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          course: '',
          batchTiming: '',
          careerGoal: ''
        });
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-lg text-center max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-[#28A745] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-[#28A745]" size={32} />
        </div>
        <h3 className="text-[#1A1A1A] mb-3">
          Application Submitted!
        </h3>
        <p className="text-[#6C6C6C] mb-6" style={{ fontSize: '15px' }}>
          Thank you for applying to CourseCraft Studios. Our admissions team will review your application and contact you within 24-48 hours.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="px-6 py-2 text-[#F6861D] border-2 border-[#F6861D] rounded-lg hover:bg-[#F6861D] hover:text-white transition-colors"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 md:p-8 shadow-lg">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors ${
              errors.name ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors ${
              errors.email ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors ${
              errors.phone ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
            placeholder="9876543210"
          />
          {errors.phone && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.phone}</p>
          )}
        </div>

        {/* Course */}
        <div>
          <label htmlFor="course" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Course Interested In *
          </label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors ${
              errors.course ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
          >
            <option value="">Select a course</option>
            {courses.map(course => (
              <option key={course.id} value={course.slug}>
                {course.name}
              </option>
            ))}
          </select>
          {errors.course && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.course}</p>
          )}
        </div>

        {/* Batch Timing */}
        <div>
          <label htmlFor="batchTiming" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Preferred Batch Timing *
          </label>
          <select
            id="batchTiming"
            name="batchTiming"
            value={formData.batchTiming}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors ${
              errors.batchTiming ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
          >
            <option value="">Select timing</option>
            <option value="morning">Morning (7 AM - 10 AM)</option>
            <option value="evening">Evening (6 PM - 9 PM)</option>
            <option value="weekend">Weekend (10 AM - 4 PM)</option>
          </select>
          {errors.batchTiming && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.batchTiming}</p>
          )}
        </div>

        {/* Career Goal */}
        <div className="md:col-span-2">
          <label htmlFor="careerGoal" className="block text-[#1A1A1A] mb-2" style={{ fontSize: '14px', fontWeight: 600 }}>
            Career Goal *
          </label>
          <textarea
            id="careerGoal"
            name="careerGoal"
            value={formData.careerGoal}
            onChange={handleChange}
            rows={4}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F6861D] transition-colors resize-none ${
              errors.careerGoal ? 'border-[#EC221F]' : 'border-gray-300'
            }`}
            placeholder="Tell us about your career aspirations and what you hope to achieve with this course..."
          />
          {errors.careerGoal && (
            <p className="text-[#EC221F] mt-1" style={{ fontSize: '13px' }}>{errors.careerGoal}</p>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            'Submitting...'
          ) : (
            <>
              Submit Application
              <Send size={20} />
            </>
          )}
        </button>
      </div>

      <p className="text-[#6C6C6C] text-center mt-4" style={{ fontSize: '13px' }}>
        By submitting this form, you agree to our Terms of Service and Privacy Policy
      </p>
    </form>
  );
}
