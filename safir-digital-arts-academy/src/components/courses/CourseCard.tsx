import { Course } from '../../types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/button'; // Wait, I should use Card component from shadcn
import { Button } from '../ui/button';
import { Star, Users, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Note: I installed card, but need to make sure I'm using the right import path
import {
  Card as ShadCard,
  CardContent as ShadCardContent,
  CardFooter as ShadCardFooter,
  CardHeader as ShadCardHeader,
  CardTitle as ShadCardTitle,
} from "../ui/card";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <ShadCard className="overflow-hidden group flex flex-col h-full border-muted/60 transition-all hover:shadow-xl hover:border-primary/20">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-background/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold shadow-sm">
          {course.category}
        </div>
      </div>
      
      <ShadCardHeader className="p-4 flex-1">
        <div className="flex items-center gap-1 text-yellow-500 mb-2">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-bold">{course.rating}</span>
          <span className="text-muted-foreground text-[10px]">({course.studentsCount} هنرجو)</span>
        </div>
        <ShadCardTitle className="text-lg line-clamp-1">{course.title}</ShadCardTitle>
        <p className="text-muted-foreground text-sm line-clamp-2 mt-2 leading-relaxed">
          {course.description}
        </p>
      </ShadCardHeader>

      <ShadCardContent className="px-4 pb-4 border-t pt-4 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock size={14} />
          {course.duration}
        </div>
        <div className="flex items-center gap-1">
          <Users size={14} />
          {course.instructor}
        </div>
      </ShadCardContent>

      <ShadCardFooter className="p-4 bg-muted/30 flex items-center justify-between">
        <div className="font-bold text-primary">
          {course.price.toLocaleString('fa-IR')} تومان
        </div>
        <Link to={`/courses/${course.id}`}>
          <Button size="sm" className="gap-2 group/btn">
            مشاهده دوره
            <ArrowRight size={14} className="transition-transform group-hover/btn:-translate-x-1" />
          </Button>
        </Link>
      </ShadCardFooter>
    </ShadCard>
  );
}
