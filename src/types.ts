export type PageRoute = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'internship' 
  | 'student-projects' 
  | 'gallery' 
  | 'testimonials' 
  | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: 'development' | 'cloud-it' | 'marketing' | 'education' | 'security';
  features: string[];
  techStack: string[];
  popular?: boolean;
}

export interface InternshipCourse {
  id: string;
  title: string;
  category: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  iconName: string;
  summary: string;
  modules: string[];
  highlights: string[];
  popular?: boolean;
}

export interface StudentProjectCategory {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  sampleTopics: string[];
  badge: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  experience: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  companyOrCollege: string;
  type: 'client' | 'intern' | 'student';
  avatar: string;
  content: string;
  rating: number;
  projectOrCourse?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'office' | 'training' | 'workshop' | 'achievements';
  imageUrl: string;
  description: string;
  date: string;
}

export interface StatItem {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'internship' | 'projects';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  imageUrl: string;
}
