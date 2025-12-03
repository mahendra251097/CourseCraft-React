export interface Testimonial {
  id: string;
  name: string;
  course: string;
  rating: number;
  review: string;
  imageUrl: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    course: 'UI/UX Design',
    rating: 5,
    review: 'The cohort-based learning at CourseCraft was transformative. Live feedback from mentors and peer collaboration helped me build a portfolio that landed me a design role at a top startup.',
    imageUrl: 'https://images.unsplash.com/photo-1543689604-6fe8dbcd1f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'UI/UX Designer at TechCorp'
  },
  {
    id: '2',
    name: 'Rahul Mehta',
    course: 'Full Stack Development',
    rating: 5,
    review: 'Best investment in my career! The live coding sessions, real-world projects, and mentor support were incredible. I went from zero coding knowledge to building full-stack apps in 16 weeks.',
    imageUrl: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'Full Stack Developer at Innovate Labs'
  },
  {
    id: '3',
    name: 'Ananya Desai',
    course: 'Digital Marketing',
    rating: 5,
    review: 'The hands-on approach with real client campaigns was a game-changer. I learned SEO, paid ads, and content strategy while building my portfolio. Highly recommend!',
    imageUrl: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'Digital Marketing Manager at GrowthX'
  },
  {
    id: '4',
    name: 'Arjun Patel',
    course: 'UI/UX + Frontend Development',
    rating: 4.5,
    review: 'Learning design and development together was the perfect combo. The cohort structure kept me accountable, and the projects I built are now in my professional portfolio.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'Product Designer at DesignHub'
  },
  {
    id: '5',
    name: 'Sneha Reddy',
    course: 'UI/UX + Digital Marketing',
    rating: 5,
    review: 'This course taught me to design with conversion in mind. Understanding both design and marketing has made me invaluable to my team. The mentors were exceptional!',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'Growth Designer at ConvertPro'
  },
  {
    id: '6',
    name: 'Karthik Iyer',
    course: 'Full Stack Lite',
    rating: 5,
    review: 'Perfect for beginners! The curriculum was focused on essentials, and within 12 weeks I built and deployed my first full-stack application. The live cohort format was motivating.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    role: 'Junior Developer at CodeCraft'
  }
];
