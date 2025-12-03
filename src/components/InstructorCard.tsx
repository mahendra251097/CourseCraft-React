import { ImageWithFallback } from './figma/ImageWithFallback';
import { Instructor } from '../data/instructors';

interface InstructorCardProps {
  instructor: Instructor;
}

export function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="mb-4">
        <ImageWithFallback
          src={instructor.imageUrl}
          alt={instructor.name}
          className="w-24 h-24 rounded-full object-cover mx-auto"
        />
      </div>

      {/* Info */}
      <div className="text-center mb-4">
        <h3 className="text-[#1A1A1A] mb-1" style={{ fontSize: '20px', fontWeight: 600 }}>
          {instructor.name}
        </h3>
        <p className="text-[#F6861D]" style={{ fontSize: '14px', fontWeight: 600 }}>
          {instructor.specialty}
        </p>
      </div>

      {/* Bio */}
      <p className="text-[#6C6C6C] text-center mb-4" style={{ fontSize: '14px', lineHeight: '1.6' }}>
        {instructor.bio}
      </p>

      {/* Expertise Tags */}
      <div className="flex flex-wrap gap-2 justify-center">
        {instructor.expertise.map((skill, index) => (
          <span 
            key={index}
            className="px-3 py-1 bg-[#F8F8F8] text-[#6C6C6C] rounded-full"
            style={{ fontSize: '12px' }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
