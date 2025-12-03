import { Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] mb-4">
            Student Success Stories
          </h2>
          <p className="text-[#6C6C6C] max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Hear from our alumni who transformed their careers through CourseCraft Studios
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id}
              className="bg-[#F8F8F8] rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(testimonial.rating) ? 'fill-[#F6861D] text-[#F6861D]' : 'text-gray-300'}
                  />
                ))}
                <span className="ml-2 text-[#6C6C6C]" style={{ fontSize: '14px' }}>
                  {testimonial.rating}
                </span>
              </div>

              {/* Review */}
              <p className="text-[#1A1A1A] mb-6" style={{ fontSize: '15px', lineHeight: '1.7' }}>
                "{testimonial.review}"
              </p>

              {/* Student Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <ImageWithFallback
                  src={testimonial.imageUrl}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 600 }} className="text-[#1A1A1A]">
                    {testimonial.name}
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>
                    {testimonial.course}
                  </p>
                  <p className="text-[#6C6C6C]" style={{ fontSize: '12px' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
