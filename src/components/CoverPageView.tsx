import React from 'react';
import { BookOpen, Users, GraduationCap, Award, Calendar, CheckSquare, Sparkles } from 'lucide-react';

interface CoverPageViewProps {
  onEnterApp: () => void;
}

export default function CoverPageView({ onEnterApp }: CoverPageViewProps) {
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl overflow-hidden shadow-xl" id="cover-page-view">
      {/* Decorative Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-0 left-0 -ml-6 -mb-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl" />
        
        <GraduationCap className="w-10 h-10 mx-auto mb-3 text-blue-100" />
        <h1 className="text-2xl font-black tracking-tight" id="cover-project-title">
          DOCTOR APPOINTMENT & TASK PORTAL
        </h1>
        <p className="text-xs uppercase tracking-widest text-blue-100 font-bold mt-1">
          Academic Group Project Submission
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Basic Course Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
            <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Course & Semester</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">CSC 421: Mobile & Web App Architecture</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Submission Window</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">27 June 2026 – 29 June 2026</span>
            </div>
          </div>
        </div>

        {/* Group Members List */}
        <div className="border border-slate-150 dark:border-slate-700 rounded-2xl p-4 space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" />
            Project Group Members
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/40 rounded-xl text-center">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center mx-auto mb-1.5 shadow-sm">NA</div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">Naasir Abdi</p>
              <p className="text-[10px] text-slate-400 mt-0.5">ID: 202304859 (Leader)</p>
            </div>
            <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/40 rounded-xl text-center">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center mx-auto mb-1.5 shadow-sm">FO</div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">Fatima Omar</p>
              <p className="text-[10px] text-slate-400 mt-0.5">ID: 202304911 (Developer)</p>
            </div>
            <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/40 rounded-xl text-center">
              <div className="w-8 h-8 rounded-full bg-violet-600 text-white font-bold text-xs flex items-center justify-center mx-auto mb-1.5 shadow-sm">AM</div>
              <p className="text-xs font-bold text-slate-800 dark:text-white">Ali Mohamed</p>
              <p className="text-[10px] text-slate-400 mt-0.5">ID: 202304103 (UI/UX)</p>
            </div>
          </div>
        </div>

        {/* Grading Rubric Compliance Checklist */}
        <div className="border border-slate-150 dark:border-slate-700 rounded-2xl p-4 space-y-3 bg-slate-50 dark:bg-slate-900">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600" />
            Grading Criteria & Feature Implementation Status
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
              <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-white truncate">App Navigation & Pages (5 pts)</span>
                <span className="text-[10px] text-slate-400">5 fully navigable custom SPA screens</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
              <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-white truncate">Database CRUD (5 pts)</span>
                <span className="text-[10px] text-slate-400">Structured tasks and doctor list CRUD</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
              <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-white truncate">UI Design & Widgets (5 pts)</span>
                <span className="text-[10px] text-slate-400">Dropdowns, TimePickers, custom Cards</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg">
              <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <div className="min-w-0">
                <span className="font-semibold block text-slate-800 dark:text-white truncate">Authentication (2 pts)</span>
                <span className="text-[10px] text-slate-400">Secure user register, login & role session</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enter Application Call to Action */}
        <button
          onClick={onEnterApp}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400"
          id="enter-app-button"
        >
          <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
          ENTER THE PORTAL DEMO
        </button>
      </div>
    </div>
  );
}
