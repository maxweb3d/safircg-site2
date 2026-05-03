import { motion } from 'motion/react';
import { COURSES } from '../constants';
import CourseCard from '../components/courses/CourseCard';
import { Button } from '../components/ui/button';
import { ArrowLeft, PlayCircle, Sparkles, Star, Trophy, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredCourses = COURSES.slice(0, 3);

  const stats = [
    { label: 'هنرجوی فعال', value: '+۵۰۰۰', icon: Users },
    { label: 'دوره آموزشی', value: '+۵۰', icon: PlayCircle },
    { label: 'مدرس متخصص', value: '+۱۵', icon: Trophy },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 pt-20 pb-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center md:text-right"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles size={16} />
                آینده هنر دیجیتال اینجاست
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                مهارت‌های <span className="text-primary italic">خلاقانه</span> خود را به سطح حرفه‌ای برسانید
              </h1>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                در آکادمی سفیر، ما شما را برای بازار کار جهانی آماده می‌کنیم. از موشن گرافیک تا هوش مصنوعی، بهترین دوره‌ها توسط اساتید تراز اول.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/courses">
                  <Button size="lg" className="px-8 h-12 text-lg gap-2">
                    شروع یادگیری
                    <ArrowLeft size={20} />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="px-8 h-12 text-lg gap-2">
                  مشاهده دوره‌ها
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <img 
                  src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800" 
                  className="rounded-3xl shadow-2xl relative z-10 object-cover w-full h-full"
                  alt="Academy"
                />
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="bg-background border shadow-xl rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`flex flex-col items-center gap-2 ${i !== 2 ? 'md:border-l' : ''}`}>
                <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-black">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-right">
            <h2 className="text-3xl font-bold mb-4">دوره‌های منتخب</h2>
            <p className="text-muted-foreground">پرطرفدارترین دوره‌های آموزشی ماه اخیر</p>
          </div>
          <Link to="/courses">
            <Button variant="ghost" className="gap-2">
              همه دوره‌ها
              <ArrowLeft size={16} />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">نظرات هنرجویان</h2>
          <p className="text-muted-foreground">هنرجویانی که با ما تخصص خود را پیدا کردند</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'رضا علوی', text: 'دوره موشن گرافیک واقعاً پروژه‌محور بود و من تونستم بلافاصله بعد دوره پروژه بگیرم.', role: 'موشن دیزاینر' },
            { name: 'مریم سپهری', text: 'کیفیت آموزش‌ها و پشتیبانی اساتید فوق‌العاده است. بهترین سرمایه‌گذاری بود.', role: 'هنرمند سه بعدی' },
            { name: 'امیر حسینی', text: 'بخش هوش مصنوعی به من کمک کرد تا گردش کار خودم رو خیلی سریع‌تر کنم.', role: 'تولیدکننده محتوا' },
          ].map((t, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-muted/20 border p-8 rounded-3xl space-y-4"
            >
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-muted-foreground italic leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10"></div>
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-[10px] text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-primary text-primary-foreground rounded-3xl p-12 md:p-20 relative overflow-hidden text-center md:text-right">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
              آماده‌اید تا به دنیای هنرمندان دیجیتال بپیوندید؟
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 leading-relaxed">
              همین امروز ثبت‌نام کنید و به جمع هنرجویان موفق ما بپیوندید. تمام دوره‌ها دارای گواهی پایان دوره و پشتیبانی اساتید هستند.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" variant="secondary" className="px-10 h-14 text-lg">
                عضویت رایگان
              </Button>
            </div>
          </div>
          <Zap className="absolute top-10 left-10 w-48 h-48 text-white/5 -rotate-12" />
        </div>
      </section>
    </div>
  );
}
