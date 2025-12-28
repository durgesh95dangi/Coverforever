
import React, { useState, useEffect } from 'react';
import { signInWithGoogle, auth } from '../../services/firebase';
import { validateFirebaseEnvironment } from '../../utils/validateEnvironment';
import { Sparkles, Mail, Lock, LogIn, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../animations/FadeIn';

const Auth: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [isReset, setIsReset] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const mapAuthError = (code: string): string => {
    switch (code) {
      case 'auth/operation-not-supported-in-this-environment':
        return "Authentication is not supported here. Please ensure you are using 'http://localhost:3000'.";
      case 'auth/popup-closed-by-user':
        return "The sign-in window was closed.";
      case 'auth/cancelled-popup-request':
        return "Sign-in was cancelled.";
      case 'auth/user-disabled':
        return "This account has been disabled.";
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return "Invalid email or password.";
      case 'auth/email-already-in-use':
        return "An account already exists with this email.";
      case 'auth/weak-password':
        return "Password should be at least 6 characters.";
      case 'auth/network-request-failed':
        return "Network error. Please check your connection.";
      default:
        return "An unexpected error occurred.";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (isReset) {
        await auth.sendPasswordResetEmail(email);
        setMessage('Reset link sent to your email.');
      } else if (isLogin) {
        await auth.signInWithEmailAndPassword(email, password);
      } else {
        await auth.createUserWithEmailAndPassword(email, password);
      }
    } catch (err: any) {
      console.error("[Firebase Debug] Auth Error:", err);
      setError(mapAuthError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    const env = validateFirebaseEnvironment();

    if (!env.isValid) {
      setError(env.error || "Browser environment not supported for Google Sign-In.");
      return;
    }

    try {
      setLoading(true);
      await signInWithGoogle();
    } catch (err: any) {
      console.error("[Firebase Debug] Google Auth Error:", err);
      setError(mapAuthError(err.code));
    } finally {
      setLoading(false);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Section: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-24 relative">
        <FadeIn direction="up" duration={0.6} className="w-full max-w-sm mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="inline-block text-xl font-bold text-slate-900 tracking-tight mb-4">CoverCraft</span>
            <h2 className="text-2xl font-bold text-slate-900">
              {isReset ? 'Reset Password' : isLogin ? 'Sign In' : 'Sign Up'}
            </h2>
            <p className="text-slate-500 font-medium">
              {isReset ? 'Enter your email to recover your password.' :
                isLogin ? 'Enter your email and password to sign in!' :
                  'Enter your details to create an account!'}
            </p>
          </div>

          <div className="space-y-6">
            {/* Social Buttons (Top) */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-slate-50 py-3.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all disabled:opacity-50"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
                <span className="text-sm">Sign in with Google</span>
              </button>
              <button
                disabled={true} // Placeholder only
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-slate-50 py-3.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all cursor-not-allowed opacity-60"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="text-sm">Sign in with X</span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <div className="relative flex justify-center text-sm"><span className="bg-white px-4 text-slate-400 font-medium">Or</span></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                <div className="space-y-5">
                  <div>
                    <label className="mb-2.5 block font-medium text-slate-900 dark:text-white">
                      Email<span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-4 px-6 font-medium text-slate-900 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all placeholder:text-slate-400"
                        placeholder="info@gmail.com"
                        required
                      />
                    </div>
                  </div>

                  {!isReset && (
                    <div>
                      <label className="mb-2.5 block font-medium text-slate-900 dark:text-white">
                        Password<span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="password"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white py-4 px-6 font-medium text-slate-900 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all placeholder:text-slate-400"
                          placeholder="Enter your password"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>
              </AnimatePresence>

              {!isReset && isLogin && (
                <div className="flex items-center justify-between">
                  <label className="flex cursor-pointer select-none items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-700">
                    <div className="relative">
                      <input type="checkbox" className="sr-only" />
                      <div className="box mr-4 flex h-5 w-5 items-center justify-center rounded border border-slate-300">
                        <span className="opacity-0">
                          <svg width="11" height="8" viewBox="0 0 11 8" fill="none" className="stroke-indigo-600"><path d="M10.0915 0.951972L10.0867 0.946075L10.0813 0.940568C9.90076 0.753564 9.61034 0.753146 9.42927 0.939309L4.16201 6.22962L1.58507 3.63469C1.40401 3.44841 1.11351 3.44879 0.932892 3.63584C0.755703 3.81933 0.755703 4.10875 0.932892 4.29224L0.932878 4.29225L0.934851 4.29424L3.58046 6.95832C3.73676 7.11955 3.94983 7.2 4.1473 7.2C4.36196 7.2 4.55963 7.11773 4.71406 6.9584L10.0468 1.60234C10.2436 1.4199 10.2421 1.1339 10.0915 0.951972ZM4.2327 6.30081L4.2317 6.2998C4.23206 6.30015 4.23237 6.30049 4.23269 6.30082L4.2327 6.30081Z" fill="currentColor" strokeWidth="0.4"></path></svg>
                        </span>
                      </div>
                    </div>
                    Keep me logged in
                  </label>
                  <button
                    type="button"
                    onClick={() => { setIsReset(true); setError(''); setMessage(''); }}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Error/Success Messages */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-3 text-rose-600 bg-rose-50 p-4 rounded-xl text-sm border border-rose-100"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{error}</span>
                  </motion.div>
                )}
                {message && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-3 text-emerald-600 bg-emerald-50 p-4 rounded-xl text-sm border border-emerald-100"
                  >
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium">{message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-xl bg-indigo-600 py-4 text-white font-medium text-base hover:bg-indigo-700 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isReset ? 'Send Recovery Link' : isLogin ? 'Sign In' : 'Create an Account'}
              </button>

              <div className="mt-6 text-center">
                <p className="font-medium text-slate-500">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-indigo-600 hover:underline"
                  >
                    {isLogin ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
                {isReset && (
                  <button
                    onClick={() => { setIsReset(false); setError(''); setMessage(''); }}
                    className="mt-4 text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </FadeIn>
      </div>

      {/* Right Section: Branding/Visual */}
      <div className="hidden lg:flex w-1/2 bg-slate-50 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[#F1F5F9]"></div>
        {/* Abstract Shapes/Background Pattern */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-lg text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl mb-6 flex items-center justify-center border border-indigo-50/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
              <Sparkles className="w-24 h-24 text-indigo-300 drop-shadow-md group-hover:scale-110 transition-transform duration-700 ease-in-out" />
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-8 right-8 bg-white p-3 rounded-2xl shadow-lg"
              >
                <Mail className="w-6 h-6 text-indigo-500" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-8 left-8 bg-white p-3 rounded-2xl shadow-lg"
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </motion.div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Craft the Perfect Cover Letter</h2>
            <p className="text-slate-500 leading-relaxed">
              Join thousands of job seekers who are getting hired faster with AI-powered personalized cover letters.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
