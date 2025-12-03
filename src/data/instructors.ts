export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
  expertise: string[];
}

export const instructors: Instructor[] = [
  {
    id: '1',
    name: 'Vikram Singh',
    specialty: 'UI/UX Design & Product Strategy',
    bio: 'Former Lead Designer at Google. 12+ years crafting user experiences for millions of users. Passionate about teaching design thinking.',
    imageUrl: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    expertise: ['UI/UX Design', 'Product Strategy', 'Design Systems', 'Figma']
  },
  {
    id: '2',
    name: 'Meera Kapoor',
    specialty: 'Full Stack Development',
    bio: 'Senior Engineer at Microsoft. Expert in MERN stack, cloud architecture, and scalable systems. Mentored 500+ developers.',
    imageUrl: 'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    expertise: ['React', 'Node.js', 'AWS', 'System Design']
  },
  {
    id: '3',
    name: 'Rohan Chatterjee',
    specialty: 'Digital Marketing & Growth',
    bio: 'Growth Marketing Lead at Swiggy. Scaled multiple startups from 0 to millions in revenue. SEO, Ads, and Content expert.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    expertise: ['SEO', 'Google Ads', 'Growth Marketing', 'Analytics']
  },
  {
    id: '4',
    name: 'Divya Nair',
    specialty: 'Frontend Development & Webflow',
    bio: 'Creative Developer with 10 years experience. Built 200+ production websites. Expert in modern frontend and no-code tools.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    expertise: ['React', 'CSS', 'Webflow', 'Animation']
  }
];
