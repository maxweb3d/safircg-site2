
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  enrolledCourses: string[];
  progress: Record<string, number>; // courseId -> percentage
  wishlist: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  image: string;
  category: 'Motion Graphics' | 'Animation' | 'Video Editing' | 'AI Content' | 'Voice Acting';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string; // e.g., "12 hours"
  lessons: Lesson[];
  introVideo?: string;
  rating: number;
  studentsCount: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isLocked: boolean;
  videoUrl?: string;
  content?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
}
