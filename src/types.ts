export type PageType = 'teen' | 'about';

export type ThemeType = 'light' | 'dark';

export interface Project {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  category: 'Website Design' | 'Graphic Design' | 'Social Media' | 'AI Content' | 'App Testing' | 'Video Editing';
  payout: string; // e.g., "₹4,000 - ₹7,000"
  numericPayout: number; // for calculator/filtering
  duration: string; // e.g., "10 Days"
  location: string;
  spotsLeft: number;
  rating: number;
  skillsRequired: string[];
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  city: string;
  role: string;
  avatar: string;
  quote: string;
  totalEarned: string;
  projectsCompleted: number;
  skills: string[];
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Payments' | 'Projects' | 'Safety';
  question: string;
  answer: string;
}

export interface StatItem {
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  highlight: string;
}

export interface AiRecommendation {
  title: string;
  category: 'Website Design' | 'Graphic Design' | 'Social Media' | 'AI Content' | 'App Testing' | 'Video Editing';
  payout: string;
  duration: string;
  matchScore: number;
  reason: string;
}
