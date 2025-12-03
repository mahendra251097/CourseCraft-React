import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react';
import { Course } from '../data/courses';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
      {/* Category Tag */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F6861D] bg-opacity-10 text-[#F6861D] rounded-full" style={{ fontSize: '14px', fontWeight: 600 }}>
          <Tag size={14} />
          Live Cohort-Based
        </span>
        {course.category === 'hybrid' && (
          <span className="px-3 py-1 bg-[#F8F8F8] text-[#6C6C6C] rounded-full" style={{ fontSize: '12px', fontWeight: 600 }}>
            HYBRID
          </span>
        )}
      </div>

      {/* Course Name */}
      <h3 className="text-[#1A1A1A] mb-3">
        {course.name}
      </h3>

      {/* Description */}
      <p className="text-[#6C6C6C] mb-6" style={{ fontSize: '15px', lineHeight: '1.6' }}>
        {course.description}
      </p>

      {/* Meta Info */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-[#6C6C6C]" style={{ fontSize: '14px' }}>
          <Clock size={16} className="text-[#F6861D]" />
          <span>{course.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-[#6C6C6C]" style={{ fontSize: '14px' }}>
          <Calendar size={16} className="text-[#F6861D]" />
          <span>Next Batch: {course.nextBatchDate}</span>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <p className="text-[#6C6C6C]" style={{ fontSize: '13px' }}>Course Fee</p>
          <p className="text-[#1A1A1A]" style={{ fontSize: '20px', fontWeight: 600 }}>
            {course.price}
          </p>
        </div>
        <a 
          href={`/course/${course.slug}`}
          className="inline-flex items-center gap-1 px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg hover:bg-[#F6861D] transition-colors"
        >
          Apply Now
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
