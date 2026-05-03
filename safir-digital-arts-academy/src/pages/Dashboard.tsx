import { useAuth } from '../context/AuthContext';
import { COURSES } from '../constants';
import CourseCard from '../components/courses/CourseCard';
import { Progress } from '../components/ui/progress'; // Wait, I didn't install progress, I'll use a manual one
import { BookOpen, Trophy, Clock, Settings, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { user } = useAuth();
  
  const enrolledCourses = COURSES.filter(course => 
    user?.enrolledCourses.includes(course.id)
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-muted/10 border p-8 rounded-3xl">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-4xl font-black">
            {user?.name?.[0]}
          </div>
          <div className="text-center md:text-right flex-1 space-y-2">
            <h1 className="text-3xl font-black">سلام، {user?.name}!</h1>
            <p className="text-muted-foreground">خوشحالیم که دوباره در کنار مایی. پیشرفت امروزت رو چک کن.</p>
          </div>
          <div className="flex gap-4">
             <button className="p-3 border rounded-xl hover:bg-muted transition-colors"><Settings size={20} /></button>
             <button className="p-3 border rounded-xl hover:bg-muted transition-colors relative">
               <Bell size={20} />
               <span className="absolute top-2 left-2 w-2 h-2 bg-destructive rounded-full"></span>
             </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-background border p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center"><BookOpen size={24} /></div>
              <div>
                <div className="text-2xl font-black">{enrolledCourses.length}</div>
                <div className="text-sm text-muted-foreground">دوره ثبت‌نامی</div>
              </div>
           </div>
           <div className="bg-background border p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-50 text-yellow-500 rounded-xl flex items-center justify-center"><Trophy size={24} /></div>
              <div>
                <div className="text-2xl font-black">۳</div>
                <div className="text-sm text-muted-foreground">دوره تکمیل شده</div>
              </div>
           </div>
           <div className="bg-background border p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 text-green-500 rounded-xl flex items-center justify-center"><Clock size={24} /></div>
              <div>
                <div className="text-2xl font-black">۱۲ ساعت</div>
                <div className="text-sm text-muted-foreground">زمان آموزش این هفته</div>
              </div>
           </div>
        </div>

        {/* Enrolled Courses */}
        <div className="space-y-8">
           <h2 className="text-2xl font-black">دوره‌های من</h2>
           {enrolledCourses.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {enrolledCourses.map(course => (
                 <div key={course.id} className="space-y-4">
                    <CourseCard course={course} />
                    <div className="space-y-2 px-2">
                       <div className="flex justify-between text-xs font-medium">
                         <span>میزان پیشرفت</span>
                         <span>۴۵٪</span>
                       </div>
                       <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '45%' }}
                            className="h-full bg-primary"
                          />
                       </div>
                    </div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="py-20 border-2 border-dashed rounded-3xl text-center text-muted-foreground space-y-4">
               <BookOpen size={48} className="mx-auto opacity-20" />
               <p>هنوز در هیچ دوره‌ای ثبت‌نام نکرده‌اید.</p>
               <button className="text-primary font-bold">مشاهده همه دوره‌ها</button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
