"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Hardcoded check as per request
    if (username === 'admin' && password === '123456') {
      localStorage.setItem('admin_token', 'zyovel_secret_token');
      router.push('/admin');
    } else {
      setError('Invalid username or password');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cream rounded-full blur-[100px] opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sage/10 rounded-full blur-[100px] opacity-50" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-charcoal/5 rounded-2xl shadow-2xl overflow-hidden relative z-10"
      >
        <div className="p-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-charcoal text-cream rounded-full mb-6">
              <Sparkles className="h-8 w-8 text-gold" />
            </div>
            <h1 className="font-serif text-3xl italic text-charcoal mb-2">ZYOVEL Admin</h1>
            <p className="font-sans text-charcoal/50 text-sm tracking-widest uppercase">Secured Access</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="font-sans text-xs uppercase tracking-[0.2em] text-charcoal/60 font-semibold ml-1">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-cream/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all text-charcoal font-sans"
                  placeholder="Enter admin username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-sans text-xs uppercase tracking-[0.2em] text-charcoal/60 font-semibold ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-cream/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all text-charcoal font-sans"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-terracotta text-sm text-center font-medium"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-charcoal text-cream rounded-xl font-sans text-sm uppercase tracking-widest font-bold hover:bg-black transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
              ) : (
                "Authenticate"
              )}
            </button>
          </form>
        </div>
        
        <div className="p-6 bg-cream/30 border-t border-charcoal/5 text-center">
          <p className="text-[10px] text-charcoal/40 font-sans uppercase tracking-[0.1em]">
            &copy; {new Date().getFullYear()} ZYOVEL Perfumes • Global Operations
          </p>
        </div>
      </motion.div>
    </div>
  );
}
