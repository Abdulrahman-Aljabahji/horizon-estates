import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Eye, EyeOff, Github, Chrome } from 'lucide-react';
import Button from './Button';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-warm-white dark:bg-charcoal p-10 shadow-2xl border border-charcoal/10 dark:border-warm-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-charcoal/40 dark:text-warm-white/40 hover:text-gold transition-colors"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-10">
              <div className="w-12 h-12 bg-gold flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-serif text-2xl font-bold">H</span>
              </div>
              <h2 className="text-3xl font-serif mb-2">Welcome Back</h2>
              <p className="text-sm text-charcoal/60 dark:text-warm-white/60">Access your exclusive property portfolio.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30 dark:text-warm-white/30" size={18} />
                  <input
                    type="email"
                    className="w-full bg-white dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    placeholder="alexander@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30 dark:text-warm-white/30" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full bg-white dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 pl-12 pr-12 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/30 dark:text-warm-white/30 hover:text-gold transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-gold" />
                  <span className="text-charcoal/60 dark:text-warm-white/60">Remember me</span>
                </label>
                <a href="#" className="text-gold font-bold hover:underline">Forgot Password?</a>
              </div>

              <Button className="w-full" size="lg">Sign In</Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-charcoal/10 dark:border-warm-white/10"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest">
                  <span className="bg-warm-white dark:bg-charcoal px-4 text-charcoal/40 dark:text-warm-white/40 font-bold">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 border border-charcoal/10 dark:border-warm-white/10 py-3 hover:bg-charcoal/5 dark:hover:bg-warm-white/5 transition-colors">
                  <Chrome size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">Google</span>
                </button>
                <button className="flex items-center justify-center gap-2 border border-charcoal/10 dark:border-warm-white/10 py-3 hover:bg-charcoal/5 dark:hover:bg-warm-white/5 transition-colors">
                  <Github size={18} />
                  <span className="text-xs font-bold uppercase tracking-widest">GitHub</span>
                </button>
              </div>
            </form>

            <p className="text-center text-xs text-charcoal/60 dark:text-warm-white/60 mt-8">
              Don't have an account? <a href="#" className="text-gold font-bold hover:underline">Apply for Membership</a>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
