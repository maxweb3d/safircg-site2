import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-muted py-12 border-t mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">آکادمی سفیر</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              آموزش تخصصی هنرهای دیجیتال، موشن گرافیک و انیمیشن با تمرکز بر ورود به بازار کار حرفه‌ای.
            </p>
            <div className="flex gap-4">
              <Instagram size={20} className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Twitter size={20} className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              <Youtube size={20} className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-wider">دسترسی سریع</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link to="/courses" className="hover:text-primary transition-colors">دوره‌های آموزشی</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">مقالات آموزشی</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">تماس با ما</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">درباره آکادمی</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-wider">دسته‌بندی‌ها</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>موشن گرافیک</li>
              <li>انیمیشن‌سازی</li>
              <li>تدوین ویدیو</li>
              <li>هوش مصنوعی</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-sm uppercase tracking-wider">اطلاعات تماس</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail size={16} />
                info@safir-academy.ir
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} />
                ۰۲۱-۱۲۳۴۵۶۷۸
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} />
                تهران، خیابان ولیعصر، برج دیجیتال
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} آکادمی هنرهای دیجیتال سفیر. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
