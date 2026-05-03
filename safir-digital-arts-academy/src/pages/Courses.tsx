import { useState } from 'react';
import { COURSES } from '../constants';
import CourseCard from '../components/courses/CourseCard';
import { Input } from '../components/ui/input';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { motion } from 'motion/react';

export default function Courses() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredCourses = COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || course.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { value: 'all', label: 'همه دسته‌ها' },
    { value: 'Motion Graphics', label: 'موشن گرافیک' },
    { value: 'Animation', label: 'انیمیشن‌سازی' },
    { value: 'AI Content', label: 'هوش مصنوعی' },
    { value: 'Voice Acting', label: 'گویندگی' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="text-center md:text-right">
          <h1 className="text-4xl font-black mb-4">دوره‌های آموزشی</h1>
          <p className="text-muted-foreground">با آموزش‌های پروژه‌محور ما، تخصص خود را پیدا کنید.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 bg-muted/30 p-4 rounded-2xl">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input 
              placeholder="جستجو در دوره‌ها..." 
              className="pr-10 h-12 bg-background border-muted"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12 bg-background border-muted">
                <div className="flex items-center gap-2">
                  <Filter size={18} />
                  <SelectValue placeholder="دسته‌بندی" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {categories.map(c => (
                  <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-muted-foreground">
              هیچ دوره‌ای با این مشخصات یافت نشد.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
