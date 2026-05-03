import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Linkedin } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('پیام شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
        {/* Info Side */}
        <div className="lg:w-1/3 space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl font-black">در تماس باشید</h1>
            <p className="text-muted-foreground leading-relaxed">
              سؤالی دارید؟ یا می‌خواهید مشاوره رایگان دریافت کنید؟ همکاران ما آماده پاسخگویی به شما هستند.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <Phone size={28} />
              </div>
              <div>
                <div className="text-sm text-muted-foreground font-medium">شماره تماس</div>
                <div className="text-xl font-bold" dir="ltr">۰۲۱-۱۲۳۴۵۶۷۸</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <Mail size={28} />
              </div>
              <div>
                <div className="text-sm text-muted-foreground font-medium">ایمیل آکادمی</div>
                <div className="text-xl font-bold">info@safir-academy.ir</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <MapPin size={28} />
              </div>
              <div>
                <div className="text-sm text-muted-foreground font-medium">آدرس حضوری</div>
                <div className="text-lg font-bold">تهران، برج دیجیتال، طبقه ۱۰</div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-8">
             <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground">ما را دنبال کنید</div>
             <div className="flex gap-4">
                {[Instagram, Twitter, Linkedin].map((Icon, idx) => (
                  <button key={idx} className="w-12 h-12 border rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <Icon size={24} />
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:w-2/3">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-muted/10 border rounded-3xl p-8 md:p-12 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label htmlFor="name">نام کامل</Label>
                  <Input id="name" placeholder="مثلاً: محمد کریمی" className="h-12 bg-background" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">ایمیل</Label>
                  <Input id="email" type="email" placeholder="example@mail.com" className="h-12 bg-background border-muted" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">موضوع پیام</Label>
                <Input id="subject" placeholder="مثلاً: سوال در مورد دوره موشن" className="h-12 bg-background border-muted" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">متن پیام</Label>
                <textarea 
                  id="message" 
                  rows={6}
                  className="w-full rounded-xl border bg-background p-4 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="پیام خود را اینجا بنویسید..."
                  required
                ></textarea>
              </div>
              
              <Button type="submit" size="lg" className="w-full md:w-auto px-12 h-14 text-lg gap-2">
                ارسال پیام
                <Send size={20} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
