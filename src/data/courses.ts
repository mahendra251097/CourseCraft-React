export interface Course {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: 'main' | 'hybrid';
  duration: string;
  nextBatchDate: string;
  price: string;
  highlights: string[];
  curriculum: string[];
  metaTitle: string;
  metaDescription: string;
  seoKeywords: string[];
}

export const courses: Course[] = [
  // Main Courses
  {
    id: '1',
    name: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'Master user-centric design principles, wireframing, prototyping, and usability testing.',
    longDescription: 'Become a skilled UI/UX designer through our comprehensive cohort-based program. Learn design thinking, user research, wireframing, prototyping with Figma, and creating stunning user interfaces that convert.',
    category: 'main',
    duration: '12 Weeks',
    nextBatchDate: 'Jan 15, 2026',
    price: '₹49,999',
    highlights: [
      'Live interactive sessions 4x per week',
      'Industry expert mentors',
      'Real client projects',
      'Portfolio building',
      'Job placement support'
    ],
    curriculum: [
      'Design Thinking & User Research',
      'Information Architecture',
      'Wireframing & Prototyping',
      'Visual Design Principles',
      'Figma Mastery',
      'Usability Testing',
      'Design Systems',
      'Portfolio Development'
    ],
    metaTitle: 'UI/UX Design Course - Live Cohort-Based Learning | CourseCraft Studios',
    metaDescription: 'Master UI/UX design with live cohort-based learning. Expert mentors, real projects, and placement support. Next batch starts Jan 15, 2026.',
    seoKeywords: ['ui ux design course', 'cohort based learning', 'live design classes', 'figma course', 'user experience']
  },
  {
    id: '2',
    name: 'Full Stack Development',
    slug: 'full-stack-development',
    description: 'Build modern web applications from frontend to backend with React, Node.js, and databases.',
    longDescription: 'Transform into a full-stack developer with our intensive cohort program. Master React, Node.js, Express, MongoDB, and deploy production-ready applications.',
    category: 'main',
    duration: '16 Weeks',
    nextBatchDate: 'Jan 20, 2026',
    price: '₹59,999',
    highlights: [
      '5 live coding sessions per week',
      'Code reviews & pair programming',
      '10+ real-world projects',
      'DevOps & deployment training',
      'Interview preparation'
    ],
    curriculum: [
      'HTML, CSS, JavaScript Fundamentals',
      'React & Modern Frontend',
      'Node.js & Express',
      'RESTful API Design',
      'Database Design (SQL & NoSQL)',
      'Authentication & Security',
      'Testing & Debugging',
      'Cloud Deployment (AWS/Vercel)'
    ],
    metaTitle: 'Full Stack Development Course - MERN Stack | CourseCraft Studios',
    metaDescription: 'Become a full-stack developer with live cohort training. React, Node.js, MongoDB, and more. Build 10+ projects. Starts Jan 20, 2026.',
    seoKeywords: ['full stack development', 'mern stack course', 'react course', 'nodejs training', 'web development']
  },
  {
    id: '3',
    name: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Master SEO, social media, content marketing, and paid advertising strategies.',
    longDescription: 'Become a digital marketing expert through hands-on cohort learning. Master SEO, Google Ads, Facebook Ads, content strategy, and analytics.',
    category: 'main',
    duration: '10 Weeks',
    nextBatchDate: 'Jan 10, 2026',
    price: '₹39,999',
    highlights: [
      'Live campaign planning sessions',
      'Google & Facebook Ads certification prep',
      'Real client campaigns',
      'SEO & content strategy',
      'Analytics & reporting'
    ],
    curriculum: [
      'Digital Marketing Fundamentals',
      'SEO & Search Marketing',
      'Social Media Marketing',
      'Google Ads & PPC',
      'Facebook & Instagram Ads',
      'Content Marketing Strategy',
      'Email Marketing',
      'Analytics & Conversion Optimization'
    ],
    metaTitle: 'Digital Marketing Course - SEO, Ads & Social Media | CourseCraft Studios',
    metaDescription: 'Master digital marketing with live cohort training. SEO, Google Ads, social media, and analytics. Real campaigns. Starts Jan 10, 2026.',
    seoKeywords: ['digital marketing course', 'seo training', 'google ads course', 'social media marketing', 'content marketing']
  },

  // Hybrid Courses
  {
    id: '4',
    name: 'UI/UX + Frontend Development',
    slug: 'ui-ux-frontend-development',
    description: 'Design beautiful interfaces and bring them to life with HTML, CSS, JavaScript, and React.',
    longDescription: 'The perfect blend of design and development. Learn to design stunning user interfaces and implement them with modern frontend technologies.',
    category: 'hybrid',
    duration: '14 Weeks',
    nextBatchDate: 'Jan 25, 2026',
    price: '₹64,999',
    highlights: [
      'Design + Code in one program',
      'Build your own design system',
      'Responsive web development',
      'React component library',
      'End-to-end project ownership'
    ],
    curriculum: [
      'UI/UX Design Principles',
      'Figma to Code Workflow',
      'HTML, CSS, JavaScript',
      'Responsive Design',
      'React & Component Design',
      'Animation & Interactions',
      'Design Systems',
      'Portfolio Projects'
    ],
    metaTitle: 'UI/UX + Frontend Development Course | CourseCraft Studios',
    metaDescription: 'Master both design and development. Learn UI/UX design, React, and frontend development in one cohort-based program.',
    seoKeywords: ['ui ux frontend course', 'design and development', 'figma to react', 'web design course']
  },
  {
    id: '5',
    name: 'UI/UX + Digital Marketing',
    slug: 'ui-ux-digital-marketing',
    description: 'Combine design expertise with marketing strategy for high-converting digital experiences.',
    longDescription: 'Create designs that convert. Learn UI/UX principles alongside digital marketing strategies to build user experiences that drive business results.',
    category: 'hybrid',
    duration: '12 Weeks',
    nextBatchDate: 'Feb 1, 2026',
    price: '₹54,999',
    highlights: [
      'Conversion-focused design',
      'Landing page optimization',
      'A/B testing & analytics',
      'Marketing psychology',
      'Growth-driven design'
    ],
    curriculum: [
      'User-Centered Design',
      'Conversion Rate Optimization',
      'Marketing Psychology',
      'Landing Page Design',
      'A/B Testing',
      'SEO for Designers',
      'Social Media Design',
      'Analytics & User Behavior'
    ],
    metaTitle: 'UI/UX + Digital Marketing Course | CourseCraft Studios',
    metaDescription: 'Learn UI/UX design and digital marketing together. Create high-converting designs backed by marketing strategy.',
    seoKeywords: ['ui ux marketing course', 'conversion design', 'landing page design', 'growth design']
  },
  {
    id: '6',
    name: 'UI/UX + Product Strategy',
    slug: 'ui-ux-product-strategy',
    description: 'Learn to design products with strategic thinking, user research, and business acumen.',
    longDescription: 'Go beyond design to become a product thinker. Combine UI/UX skills with product strategy, roadmapping, and business thinking.',
    category: 'hybrid',
    duration: '14 Weeks',
    nextBatchDate: 'Feb 5, 2026',
    price: '₹69,999',
    highlights: [
      'Product thinking & strategy',
      'User research at scale',
      'Roadmapping & prioritization',
      'Stakeholder management',
      'Product-led growth'
    ],
    curriculum: [
      'Product Strategy Fundamentals',
      'User Research & Validation',
      'Product Roadmapping',
      'Design Sprints',
      'Feature Prioritization',
      'Metrics & KPIs',
      'Product Design',
      'Go-to-Market Strategy'
    ],
    metaTitle: 'UI/UX + Product Strategy Course | CourseCraft Studios',
    metaDescription: 'Become a product designer with strategic thinking. Learn UI/UX design, product strategy, and business fundamentals.',
    seoKeywords: ['product design course', 'product strategy', 'ui ux product', 'design thinking']
  },
  {
    id: '7',
    name: 'Digital Marketing + Content Strategy',
    slug: 'digital-marketing-content-strategy',
    description: 'Master content creation, storytelling, SEO content, and integrated marketing campaigns.',
    longDescription: 'Become a content marketing powerhouse. Learn to create compelling content strategies that drive engagement and conversions.',
    category: 'hybrid',
    duration: '11 Weeks',
    nextBatchDate: 'Jan 18, 2026',
    price: '₹44,999',
    highlights: [
      'Content strategy frameworks',
      'SEO content writing',
      'Storytelling for brands',
      'Multi-channel campaigns',
      'Content analytics'
    ],
    curriculum: [
      'Content Strategy Fundamentals',
      'SEO Content Writing',
      'Brand Storytelling',
      'Content Calendar Planning',
      'Blog & Article Writing',
      'Social Media Content',
      'Video Content Strategy',
      'Content Performance Analytics'
    ],
    metaTitle: 'Digital Marketing + Content Strategy Course | CourseCraft Studios',
    metaDescription: 'Master content marketing and strategy. SEO writing, storytelling, and multi-channel campaigns in one program.',
    seoKeywords: ['content marketing course', 'content strategy', 'seo writing', 'brand storytelling']
  },
  {
    id: '8',
    name: 'Product Design + Webflow',
    slug: 'product-design-webflow',
    description: 'Design and build production-ready websites without code using Webflow.',
    longDescription: 'Learn product design and bring your designs to life with Webflow. No coding required to build professional, responsive websites.',
    category: 'hybrid',
    duration: '10 Weeks',
    nextBatchDate: 'Feb 8, 2026',
    price: '₹49,999',
    highlights: [
      'No-code web development',
      'Webflow CMS mastery',
      'Responsive design',
      'Animations & interactions',
      'Client project workflow'
    ],
    curriculum: [
      'Product Design Basics',
      'Webflow Fundamentals',
      'Responsive Web Design',
      'CMS & Dynamic Content',
      'Animations & Interactions',
      'SEO in Webflow',
      'Client Handoff',
      'Freelancing with Webflow'
    ],
    metaTitle: 'Product Design + Webflow Course | CourseCraft Studios',
    metaDescription: 'Learn product design and Webflow development. Build professional websites without code. Perfect for designers.',
    seoKeywords: ['webflow course', 'no code development', 'product design webflow', 'web design']
  },
  {
    id: '9',
    name: 'Full Stack Lite',
    slug: 'full-stack-lite',
    description: 'Frontend + Backend Essentials - Perfect for aspiring developers starting their journey.',
    longDescription: 'A streamlined path to full-stack development. Focus on essential frontend and backend skills to build complete web applications.',
    category: 'hybrid',
    duration: '12 Weeks',
    nextBatchDate: 'Jan 22, 2026',
    price: '₹44,999',
    highlights: [
      'Fast-track to full-stack',
      'Essential skills only',
      'Project-based learning',
      'API integration',
      'Deployment ready'
    ],
    curriculum: [
      'JavaScript Fundamentals',
      'React Basics',
      'Node.js Essentials',
      'REST API Development',
      'Database Basics',
      'Authentication',
      'Deployment (Vercel/Netlify)',
      'Full-Stack Project'
    ],
    metaTitle: 'Full Stack Lite Course - Frontend + Backend Essentials | CourseCraft Studios',
    metaDescription: 'Fast-track to full-stack development. Learn essential frontend and backend skills. Perfect for beginners. Starts Jan 22, 2026.',
    seoKeywords: ['full stack course', 'web development basics', 'frontend backend course', 'beginner coding']
  }
];

export const getMainCourses = () => courses.filter(c => c.category === 'main');
export const getHybridCourses = () => courses.filter(c => c.category === 'hybrid');
export const getCourseBySlug = (slug: string) => courses.find(c => c.slug === slug);
