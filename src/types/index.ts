export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  year: string;
  gradient: string;
  link?: string;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
};

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
};
