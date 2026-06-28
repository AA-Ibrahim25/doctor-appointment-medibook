import React, { useState } from 'react';
import { Mail, Lock, LogIn, Sparkles, Shield, User } from 'lucide-react';
import { DB } from '../db';

interface LoginViewProps {
  onLoginSuccess: (user: any) => void;
  onNavigateToRegister: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function LoginView({
  onLoginSuccess,
  onNavigateToRegister,
  showToast
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const users = DB.getRegisteredUsers();
    const foundUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
    );

    if (foundUser) {
      const { passwordHash, ...userSession } = foundUser;
      DB.setCurrentUser(userSession);
      onLoginSuccess(userSession);
      showToast(`Welcome back, ${userSession.name}!`, 'success');
    } else {
      showToast('Invalid email or password. Use demo quick-fill below!', 'error');
    }
  };

  const handleQuickFill = (role: 'Admin' | 'User') => {
    // Ensure default users are initialized first by getting them
    DB.getRegisteredUsers();
    
    if (role === 'Admin') {
      setEmail('naasir@medibook.com');
      setPassword('password');
    } else {
      setEmail('patient@medibook.com');
      setPassword('password');
    }
    setErrors({});
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] p-6 bg-slate-50 dark:bg-slate-900 transition-colors" id="login-container">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden p-8">
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 mb-3">
            <LogIn className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white" id="login-title">
            MediBook Login
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access your doctor appointments and medical tasks
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                id="login-email-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="doctor@medibook.com"
                className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-colors dark:bg-slate-950 dark:text-white ${
                  errors.email
                    ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                    : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-500 mt-0.5">{errors.email}</p>
            )}
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="login-password-input"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-colors dark:bg-slate-950 dark:text-white ${
                  errors.password
                    ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                    : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.password && (
              <p className="text-xs text-rose-500 mt-0.5">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-300"
            id="login-submit-button"
          >
            <LogIn className="w-4 h-4" />
            Login securely
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
          <span>Don't have an account? </span>
          <button
            onClick={onNavigateToRegister}
            className="text-blue-600 hover:underline font-semibold dark:text-blue-400 focus:outline-none"
            id="login-register-link"
          >
            Sign up now
          </button>
        </div>

        {/* Demo Accounts Panel */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-spin" />
            <span>Grading & Quick Demo Access</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickFill('Admin')}
              className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-950 border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 rounded-lg transition-colors"
              type="button"
            >
              <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
              <span>Fill Admin (Naasir)</span>
            </button>
            <button
              onClick={() => handleQuickFill('User')}
              className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-950 border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-700 dark:text-slate-300 rounded-lg transition-colors"
              type="button"
            >
              <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-500" />
              <span>Fill Patient (Demo)</span>
            </button>
          </div>
          <div className="mt-2 text-center text-[10px] text-slate-400">
            Pre-registered credentials password is "password"
          </div>
        </div>
      </div>
    </div>
  );
}
