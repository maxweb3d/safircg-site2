import { BLOG_POSTS } from '../constants';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="text-center md:text-right">
          <h1 className="text-4xl font-black mb-4">وبلاگ آموزشی</h1>
          <p className="text-muted-foreground">جدیدترین اخبار و آموزش‌های دنیای هنرهای دیجیتال</p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-muted/60 hover:shadow-xl transition-all group flex flex-col md:flex-row h-full">
                <div className="md:w-1/3 aspect-video md:aspect-auto relative overflow-hidden">
                   <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={post.title} />
                </div>
                <div className="md:w-2/3 p-6 flex flex-col">
                  <div className="flex gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1"><Calendar size={14} />{post.date}</div>
                    <div className="flex items-center gap-1"><User size={14} />{post.author}</div>
                  </div>
                  <CardTitle className="text-2xl mb-4 leading-tight hover:text-primary cursor-pointer transition-colors max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                    {post.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex gap-2">
                       {post.tags.map(tag => (
                         <span key={tag} className="text-[10px] bg-secondary px-2 py-1 rounded-full font-medium">{tag}</span>
                       ))}
                    </div>
                    <Button variant="link" className="p-0 h-auto gap-1">
                      ادامه مطلب
                      <ArrowLeft size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
