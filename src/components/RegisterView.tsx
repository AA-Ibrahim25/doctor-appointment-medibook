import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus, Sparkles, ShieldCheck } from 'lucide-react';
import { DB } from '../db';

interface RegisterViewProps {
  onRegisterSuccess: () => void;
  onNavigateToLogin: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function RegisterView({
  onRegisterSuccess,
  onNavigateToLogin,
  showToast
}: RegisterViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'Admin' | 'User'>('User');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name) {
      newErrors.name = 'Full name is required';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const result = DB.registerUser(name, email, password, role);
    if (typeof result === 'string') {
      showToast(result, 'error');
    } else {
      showToast('Registration successful! Please log in now.', 'success');
      onRegisterSuccess();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] p-6 bg-slate-50 dark:bg-slate-900 transition-colors" id="register-container">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden p-8">
        <div className="text-center mb-6">
          <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 mb-3">
            <UserPlus className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white" id="register-title">
            Create Account
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Sign up for the MediBook Healthcare Portal
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Full Name input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </span>
              <input
                id="register-name-input"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Naasir Abdi"
                className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-colors dark:bg-slate-950 dark:text-white ${
                  errors.name
                    ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                    : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.name && (
              <p className="text-xs text-rose-500 mt-0.5">{errors.name}</p>
            )}
          </div>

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
                id="register-email-input"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="naasir@medibook.com"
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

          {/* Role select */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Account Type / Role
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('User')}
                className={`flex items-center justify-center gap-2 py-2 px-3 text-xs rounded-lg border font-medium transition-colors ${
                  role === 'User'
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-700 dark:text-blue-300 ring-2 ring-blue-200 dark:ring-blue-950'
                    : 'border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Patient (User)
              </button>
              <button
                type="button"
                onClick={() => setRole('Admin')}
                className={`flex items-center justify-center gap-2 py-2 px-3 text-xs rounded-lg border font-medium transition-colors ${
                  role === 'Admin'
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-700 dark:text-blue-300 ring-2 ring-blue-200 dark:ring-blue-950'
                    : 'border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Healthcare Admin
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Admin users can add, edit, and delete Doctors from the database.
            </p>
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
                id="register-password-input"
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

          {/* Confirm Password input */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="register-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-colors dark:bg-slate-950 dark:text-white ${
                  errors.confirmPassword
                    ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                    : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-rose-500 mt-0.5">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-md hover:shadow-lg transition-all focus:outline-none"
            id="register-submit-button"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            Register Account
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
          <span>Already have an account? </span>
          <button
            onClick={onNavigateToLogin}
            className="text-blue-600 hover:underline font-semibold dark:text-blue-400 focus:outline-none"
            id="register-login-link"
          >
            Log in instead
          </button>
        </div>
      </div>
    </div>
  );
}
