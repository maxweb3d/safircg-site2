import { useParams, useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { ScrollArea } from '../components/ui/scroll-area';
import { CheckCircle2, Play, Users, Clock, Calendar, Star, Info, ListChecks, User as UserIcon, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, enrollInCourse } = useAuth();
  
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return <div className="container mx-auto px-4 py-20 text-center">دوره مورد نظر یافت نشد.</div>;
  }

  const isEnrolled = user?.enrolledCourses.includes(course.id);

  const handleEnroll = () => {
    if (!user) {
      toast.error('لطفاً ابتدا وارد حساب کاربری خود شوید.');
      navigate('/login');
      return;
    }
    enrollInCourse(course.id);
    toast.success('شما با موفقیت در این دوره ثبت‌نام کردید!');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="flex-1 space-y-10">
          {/* Header */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{course.category}</Badge>
              <Badge variant="outline">{course.level}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-black">{course.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {course.description}
            </p>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1">
                <UserIcon size={16} className="text-primary" />
                <span>مدرس: {course.instructor}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                <span>{course.rating} (۳۴۰ امتیاز)</span>
              </div>
              <div className="flex items-center gap-1">
                <Users size={16} className="text-primary" />
                <span>{course.studentsCount} دانشجو</span>
              </div>
            </div>
          </div>

          {/* Video / Image */}
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl group">
             <img src={course.image} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt={course.title} />
             <div className="absolute inset-0 flex items-center justify-center">
                <Button size="icon" className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 transition-all">
                  <Play size={40} className="text-white fill-white" />
                </Button>
             </div>
             <div className="absolute bottom-6 right-6 text-white text-sm font-medium bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
               پیش‌نمایش دوره
             </div>
          </div>

          {/* Tabs */}
          <Tabs dir="rtl" defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 mb-8 overflow-x-auto">
              <TabsTrigger value="overview" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-6 py-4 h-full text-lg">توضیحات</TabsTrigger>
              <TabsTrigger value="curriculum" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-6 py-4 h-full text-lg">سرفصل‌ها</TabsTrigger>
              <TabsTrigger value="instructor" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent rounded-none px-6 py-4 h-full text-lg">مدرس</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="text-lg leading-relaxed text-muted-foreground space-y-6 outline-none">
              <h3 className="text-foreground font-bold text-2xl mb-4">درباره این دوره</h3>
              <p>
                این دوره به صورت کاملاً پروژه‌محور طراحی شده است تا شما را از سطح مقدماتی به سطح حرفه‌ای برساند. در پایان این دوره شما قادر خواهید بود پروژه‌های تجاری واقعی را اجرا کنید.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                {['دسترسی مادام‌العمر', 'پروژه‌های عملی', 'گواهی پایان دوره', 'پشتیبانی اختصاصی اساتید'].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={24} className="text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="curriculum" className="outline-none">
              <div className="space-y-4">
                {course.lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="flex items-center justify-between p-5 border rounded-2xl hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold">{lesson.title}</h4>
                        <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                      </div>
                    </div>
                    {lesson.isLocked && !isEnrolled ? (
                      <Lock size={18} className="text-muted-foreground" />
                    ) : (
                      <Play size={18} className="text-primary hover:scale-110 cursor-pointer" />
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="instructor" className="outline-none">
               <div className="flex flex-col md:flex-row gap-8 items-start">
                 <div className="w-32 h-32 rounded-3xl bg-secondary overflow-hidden">
                    <img src={course.image} className="w-full h-full object-cover" alt={course.instructor} />
                 </div>
                 <div className="space-y-4">
                   <h3 className="text-2xl font-bold">{course.instructor}</h3>
                   <p className="text-muted-foreground">متخصص موشن گرافیک و انیمیشن با ۱۰ سال سابقه فعالیت در صنعت دیجیتال و همکاری با شرکت‌های بین‌المللی.</p>
                 </div>
               </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-[400px] space-y-6">
          <div className="border rounded-3xl p-8 sticky top-24 shadow-sm bg-muted/10">
            <div className="text-3xl font-black mb-8 text-primary">
              {course.price.toLocaleString('fa-IR')} تومان
            </div>
            
            <Button 
               size="lg" 
               className="w-full h-14 text-xl font-bold rounded-2xl mb-4"
               onClick={handleEnroll}
               disabled={isEnrolled}
            >
              {isEnrolled ? 'قبلاً ثبت‌نام شده‌اید' : 'ثبت‌نام در دوره'}
            </Button>
            
            <p className="text-center text-sm text-muted-foreground mb-8">ضمانت بازگشت وجه تا ۷ روز</p>
            
            <div className="space-y-4 pt-8 border-t">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock size={18} />
                  <span>مدت آموزش:</span>
                </div>
                <span className="font-medium">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar size={18} />
                  <span>بروزرسانی:</span>
                </div>
                <span className="font-medium">۱۴۰۳/۰۲</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ListChecks size={18} />
                  <span>تعداد دروس:</span>
                </div>
                <span className="font-medium">{course.lessons.length} درس</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
