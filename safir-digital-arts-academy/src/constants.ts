import { Course, BlogPost } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'دوره جامع موشن گرافیک حرفه‌ای',
    description: 'در این دوره شما از صفر تا صد با نرم‌افزارهای After Effects و Illustrator برای ساخت موشن گرافیک‌های جذاب آشنا می‌شوید.',
    instructor: 'محسن موسوی',
    price: 2500000,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    category: 'Motion Graphics',
    level: 'Intermediate',
    duration: '40 ساعت',
    rating: 4.8,
    studentsCount: 1250,
    lessons: [
      { id: 'l1', title: 'آشنایی با محیط نرم‌افزار', duration: '15:00', isLocked: false },
      { id: 'l2', title: 'کار با لایه‌ها و ابزارها', duration: '25:00', isLocked: true },
      { id: 'l3', title: 'متحرک‌سازی مقدماتی', duration: '45:00', isLocked: true },
    ],
  },
  {
    id: '2',
    title: 'تولید محتوا با هوش مصنوعی',
    description: 'چگونه از هوش مصنوعی برای تولید محتوای ویدیویی، تصویری و متنی استفاده کنیم و سرعت کار خود را ۱۰ برابر کنیم.',
    instructor: 'سارا احمدی',
    price: 1800000,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    category: 'AI Content',
    level: 'Beginner',
    duration: '15 ساعت',
    rating: 4.9,
    studentsCount: 850,
    lessons: [
      { id: 'l1', title: 'معرفی ابزارهای هوش مصنوعی', duration: '20:00', isLocked: false },
    ],
  },
  {
    id: '3',
    title: 'دوبله و گویندگی حرفه‌ای',
    description: 'فن بیان، کنترل تنفس و تکنیک‌های گویندگی برای انیمیشن و فیلم.',
    instructor: 'علی رضایی',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800',
    category: 'Voice Acting',
    level: 'Beginner',
    duration: '20 ساعت',
    rating: 4.7,
    studentsCount: 450,
    lessons: [],
  },
  {
    id: '4',
    title: 'انیمیشن‌سازی سه بعدی در بلندر',
    description: 'ساخت کاراکتر و محیط‌های سه بعدی حرفه‌ای با نرم‌افزار قدرتمند Blender.',
    instructor: 'مهدی حسینی',
    price: 3200000,
    image: 'https://images.unsplash.com/photo-1615478546505-da570b6f5010?auto=format&fit=crop&q=80&w=800',
    category: 'Animation',
    level: 'Advanced',
    duration: '55 ساعت',
    rating: 4.9,
    studentsCount: 600,
    lessons: [],
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'آینده موشن گرافیک در سال ۲۰۲۶',
    excerpt: 'چگونه هوش مصنوعی دنیای موشن گرافیک را متحول کرده است؟',
    content: 'متن کامل مقاله...',
    author: 'محسن موسوی',
    date: '۱۴۰۳/۰۲/۱۲',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    tags: ['Motion Graphics', 'AI'],
  },
  {
    id: 'b2',
    title: 'چرا یادگیری بلندر برای هنرمندان ضروری است؟',
    excerpt: 'بررسی مزایا و امکانات نرم‌افزار بلندر در بازار کار مدرن.',
    content: 'متن کامل مقاله...',
    author: 'مهدی حسینی',
    date: '۱۴۰۳/۰۱/۱۵',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    tags: ['Blender', '3D Animation'],
  }
];
