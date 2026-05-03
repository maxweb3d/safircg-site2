import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { motion } from 'motion/react';
import { LogIn, UserPlus } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('لطفاً ایمیل خود را وارد کنید.');
      return;
    }
    await login(email);
    toast.success('بازگشت شما را خیر‌مقدم می‌گوییم!');
    navigate('/dashboard');
  };

  return (
    <div className="container mx-auto px-4 h-[80vh] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-muted/20 border rounded-3xl p-8 md:p-12"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black mb-4">ورود / عضویت</h1>
          <p className="text-muted-foreground">به آکادمی سفیر خوش آمدید</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">ایمیل</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="example@mail.com" 
              className="h-12 text-left"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <Button type="submit" size="lg" className="w-full h-12 text-lg gap-2">
             ورود به حساب
             <LogIn size={20} />
          </Button>

          <div className="relative py-4">
             <div className="absolute inset-0 flex items-center">
               <span className="w-full border-t"></span>
             </div>
             <div className="relative flex justify-center text-xs uppercase">
               <span className="bg-background px-2 text-muted-foreground font-medium">یا</span>
             </div>
          </div>

          <Button type="button" variant="outline" size="lg" className="w-full h-12 text-lg gap-2">
             ثبت‌نام جدید
             <UserPlus size={20} />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
