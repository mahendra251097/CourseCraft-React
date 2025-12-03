import { CourseCard } from './CourseCard';
import { getMainCourses, getHybridCourses } from '../data/courses';

interface CoursesGridProps {
  showAll?: boolean;
}

export function CoursesGrid({ showAll = false }: CoursesGridProps) {
  const mainCourses = getMainCourses();
  const hybridCourses = getHybridCourses();
  
  const displayMainCourses = showAll ? mainCourses : mainCourses.slice(0, 3);
  const displayHybridCourses = showAll ? hybridCourses : hybridCourses.slice(0, 3);

  return (
    <section className="bg-[#F8F8F8] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] mb-4">
            Our Courses
          </h2>
          <p className="text-[#6C6C6C] max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Industry-relevant programs designed to transform you into a skilled professional. 
            Learn from experts, build real projects, and get placement support.
          </p>
        </div>

        {/* Main Courses */}
        <div className="mb-12">
          <h3 className="text-[#1A1A1A] mb-6">
            Core Programs
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayMainCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        {/* Hybrid Courses */}
        <div>
          <div className="mb-6">
            <h3 className="text-[#1A1A1A] mb-2">
              Hybrid Programs
            </h3>
            <p className="text-[#6C6C6C]" style={{ fontSize: '15px' }}>
              Master multiple in-demand skills in one comprehensive program
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayHybridCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        {/* View All Link */}
        {!showAll && (
          <div className="text-center mt-12">
            <a 
              href="/courses"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#F6861D] text-white rounded-lg hover:bg-[#e57810] transition-colors shadow-md"
            >
              View All Courses
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
