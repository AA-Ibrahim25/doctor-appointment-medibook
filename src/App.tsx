import React, { useState, useEffect } from 'react';
import {
  Stethoscope,
  LayoutDashboard,
  ClipboardList,
  Calendar,
  History,
  User as UserIcon,
  Users,
  Shield,
  LogOut,
  Sun,
  Moon,
  Info,
  Sparkles,
  Award
} from 'lucide-react';
import { DB } from './db';
import { User, Task, Doctor, Appointment, Priority, TaskStatus } from './types';

// Components
import CoverPageView from './components/CoverPageView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import DashboardView from './components/DashboardView';
import TasksView from './components/TasksView';
import TaskFormView from './components/TaskFormView';
import DoctorsView from './components/DoctorsView';
import Notification, { Toast } from './components/Notification';

export default function App() {
  // Page state
  const [currentPage, setCurrentPage] = useState<'cover_page' | 'login' | 'register' | 'dashboard' | 'tasks' | 'task_form' | 'doctors'>('cover_page');
  
  // Data state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  
  // Sub-states
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('Friday, 26 June 2026');

  // Load initial session and databases
  useEffect(() => {
    // Session
    const user = DB.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCurrentPage('dashboard');
      
      // Load data
      setTasks(DB.getTasks(user.id));
      setAppointments(DB.getAppointments(user.id));
    }
    
    // Global Doctors List
    setDoctors(DB.getDoctors());

    // Theme preference
    const savedTheme = localStorage.getItem('medibook_theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }

    // Dynamic Time
    const interval = setInterval(() => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setCurrentTimeStr(now.toLocaleDateString('en-US', options));
    }, 10000);

    // Initial call
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    setCurrentTimeStr(now.toLocaleDateString('en-US', options));

    return () => clearInterval(interval);
  }, []);

  // Update lists when user session changes
  useEffect(() => {
    if (currentUser) {
      setTasks(DB.getTasks(currentUser.id));
      setAppointments(DB.getAppointments(currentUser.id));
    } else {
      setTasks([]);
      setAppointments([]);
    }
  }, [currentUser]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({
      id: Date.now().toString(),
      message,
      type
    });
  };

  // Toggle Theme
  const toggleTheme = () => {
    const newVal = !isDark;
    setIsDark(newVal);
    localStorage.setItem('medibook_theme', newVal ? 'dark' : 'light');
    showToast(newVal ? 'Dark theme enabled' : 'Light theme enabled', 'info');
  };

  // Logout routine
  const handleLogout = () => {
    DB.setCurrentUser(null);
    setCurrentUser(null);
    setCurrentPage('login');
    showToast('Logged out successfully', 'info');
  };

  // --- CRUD ACTIONS FOR TASKS ---
  const handleCreateTask = (taskData: { title: string; description: string; priority: Priority; status: TaskStatus; dueDate: string }) => {
    if (!currentUser) return;
    const newTask = DB.addTask(currentUser.id, taskData);
    setTasks(DB.getTasks(currentUser.id));
    setCurrentPage('tasks');
    showToast(`Task "${newTask.title}" scheduled!`, 'success');
  };

  const handleUpdateTask = (taskData: { title: string; description: string; priority: Priority; status: TaskStatus; dueDate: string }) => {
    if (!currentUser || !taskToEdit) return;
    const updated: Task = {
      ...taskToEdit,
      ...taskData
    };
    DB.updateTask(currentUser.id, updated);
    setTasks(DB.getTasks(currentUser.id));
    setTaskToEdit(null);
    setCurrentPage('tasks');
    showToast('Task details updated', 'success');
  };

  const handleDeleteTask = (taskId: string) => {
    if (!currentUser) return;
    DB.deleteTask(currentUser.id, taskId);
    setTasks(DB.getTasks(currentUser.id));
    showToast('Task removed from list', 'info');
  };

  const handleToggleTaskStatus = (taskId: string) => {
    if (!currentUser) return;
    const userTasks = DB.getTasks(currentUser.id);
    const task = userTasks.find(t => t.id === taskId);
    if (task) {
      task.status = task.status === 'Done' ? 'Pending' : 'Done';
      DB.updateTask(currentUser.id, task);
      setTasks(DB.getTasks(currentUser.id));
      showToast(task.status === 'Done' ? 'Task completed! Good job 🎉' : 'Task marked as pending', 'success');
    }
  };

  // --- CRUD ACTIONS FOR DOCTORS (ADMIN PRIVILEGED) ---
  const handleAddDoctor = (docData: Omit<Doctor, 'id' | 'avatarInitials'>) => {
    const newDoc = DB.addDoctor(docData);
    setDoctors(DB.getDoctors());
    showToast(`Physician ${newDoc.name} registered successfully!`, 'success');
  };

  const handleUpdateDoctor = (doc: Doctor) => {
    DB.updateDoctor(doc);
    setDoctors(DB.getDoctors());
    showToast(`Doctor profile for ${doc.name} updated`, 'success');
  };

  const handleDeleteDoctor = (doctorId: string) => {
    DB.deleteDoctor(doctorId);
    setDoctors(DB.getDoctors());
    showToast('Doctor profile deleted', 'info');
  };

  // --- APPOINTMENTS BOOKING ACTIONS ---
  const handleBookAppointment = (apptData: Omit<Appointment, 'id' | 'userId'>) => {
    if (!currentUser) {
      showToast('You must be logged in to book consultations', 'error');
      return;
    }
    const newAppt = DB.addAppointment(currentUser.id, apptData);
    setAppointments(DB.getAppointments(currentUser.id));
    showToast(`Consultation with ${newAppt.doctorName} booked for ${new Date(newAppt.date).toLocaleDateString()}`, 'success');
  };

  const handleCancelAppointment = (appt: Appointment) => {
    if (!currentUser) return;
    const updated: Appointment = {
      ...appt,
      status: 'Cancelled'
    };
    DB.updateAppointment(currentUser.id, updated);
    setAppointments(DB.getAppointments(currentUser.id));
    showToast(`Appointment with ${appt.doctorName} cancelled`, 'info');
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors p-4 flex flex-col justify-between" id="app-wrapper">
        
        {/* TOP COMPACT HEADER (For styling & theme change easily available everywhere) */}
        <header className="max-w-7xl w-full mx-auto flex items-center justify-between py-2 px-4 mb-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-white block tracking-tight">MediBook</span>
              <span className="text-[9px] text-slate-400 block -mt-0.5">Healthcare Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick cover page link */}
            <button
              onClick={() => setCurrentPage('cover_page')}
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-950 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-lg transition-colors border border-slate-200/50 dark:border-slate-800"
              title="View cover sheet"
            >
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>Project Cover Sheet</span>
            </button>

            {/* Theme selector */}
            <button
              onClick={toggleTheme}
              className="p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors border border-slate-200/50 dark:border-slate-800"
              title="Toggle theme mode"
              id="theme-toggler"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-blue-600" />}
            </button>
          </div>
        </header>

        {/* MAIN ROUTER SWITCHER */}
        <main className="flex-1 max-w-7xl w-full mx-auto flex flex-col justify-center py-2">
          {currentPage === 'cover_page' ? (
            <CoverPageView onEnterApp={() => currentUser ? setCurrentPage('dashboard') : setCurrentPage('login')} />
          ) : !currentUser ? (
            // NOT LOGGED IN
            currentPage === 'register' ? (
              <RegisterView
                onRegisterSuccess={() => setCurrentPage('login')}
                onNavigateToLogin={() => setCurrentPage('login')}
                showToast={showToast}
              />
            ) : (
              <LoginView
                onLoginSuccess={(user) => {
                  setCurrentUser(user);
                  setCurrentPage('dashboard');
                }}
                onNavigateToRegister={() => setCurrentPage('register')}
                showToast={showToast}
              />
            )
          ) : (
            // LOGGED IN: SHELL WITH SIDEBAR NAVIGATION (Exact match to mockup)
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="app-shell-grid">
              
              {/* SIDEBAR NAVIGATION */}
              <aside className="lg:col-span-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-4 shadow-sm" id="main-sidebar">
                {/* User Card */}
                <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {currentUser.name[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-800 dark:text-white truncate flex items-center gap-1.5">
                      {currentUser.name}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {currentUser.role === 'Admin' ? (
                        <span className="bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-amber-200 dark:border-amber-900">
                          👑 Admin
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900">
                          Patient
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Nav Links */}
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 block px-3 mb-2">
                    Main
                  </span>

                  <button
                    onClick={() => setCurrentPage('dashboard')}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl transition-all text-left ${
                      currentPage === 'dashboard'
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Dashboard</span>
                  </button>

                  <button
                    onClick={() => setCurrentPage('tasks')}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl transition-all text-left ${
                      currentPage === 'tasks' || currentPage === 'task_form'
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    <ClipboardList className="w-4 h-4" />
                    <span>My Tasks</span>
                  </button>

                  <button
                    onClick={() => setCurrentPage('doctors')}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl transition-all text-left ${
                      currentPage === 'doctors'
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Doctor List & Booking</span>
                  </button>
                </div>

                {/* Info Box */}
                <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/50 dark:border-blue-900/30 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-400">
                    <Info className="w-3.5 h-3.5" />
                    <span>Selected Topic</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    <strong>Doctor Appointment</strong> is integrated as the custom core medical topic. Use the panel to add/edit medical staff or schedule clinical consults!
                  </p>
                </div>

                <hr className="border-slate-100 dark:border-slate-700" />

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all text-left focus:outline-none"
                  id="sidebar-logout-button"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout Session</span>
                </button>
              </aside>

              {/* MAIN RIGHT PANEL */}
              <div className="lg:col-span-9 space-y-5" id="main-content-area">
                
                {/* TOP HEADER GREETING (Exact from mockup) */}
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div>
                    <h1 className="text-base font-black text-slate-800 dark:text-white" id="main-welcome-greeting">
                      Good morning, {currentUser.name.split(' ')[0]} 👋
                    </h1>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                      {currentTimeStr}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right hidden sm:block">
                      <span className="text-[11px] font-bold text-slate-800 dark:text-white block leading-none">{currentUser.name}</span>
                      <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">{currentUser.email}</span>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-950 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs">
                      {currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>
                  </div>
                </div>

                {/* DYNAMIC SCREEN SWITCHER */}
                <div className="animate-fade-in" id="routed-view-wrapper">
                  {currentPage === 'dashboard' && (
                    <DashboardView
                      currentUser={currentUser}
                      tasks={tasks}
                      doctors={doctors}
                      appointments={appointments}
                      onNavigateToTasks={() => setCurrentPage('tasks')}
                      onNavigateToDoctors={() => setCurrentPage('doctors')}
                      onNavigateToAppointments={() => setCurrentPage('doctors')} // Maps to booked appointments tab
                      onAddTask={() => {
                        setTaskToEdit(null);
                        setCurrentPage('task_form');
                      }}
                      onAddDoctor={() => {
                        setCurrentPage('doctors');
                        showToast('Scroll to doctor controls to register physician', 'info');
                      }}
                      onEditTask={(task) => {
                        setTaskToEdit(task);
                        setCurrentPage('task_form');
                      }}
                      onToggleTaskStatus={handleToggleTaskStatus}
                      onEditDoctor={(doc) => {
                        setCurrentPage('doctors');
                        showToast(`Click "Edit" next to Dr. ${doc.name}`, 'info');
                      }}
                    />
                  )}

                  {currentPage === 'tasks' && (
                    <TasksView
                      tasks={tasks}
                      onAddTask={() => {
                        setTaskToEdit(null);
                        setCurrentPage('task_form');
                      }}
                      onEditTask={(task) => {
                        setTaskToEdit(task);
                        setCurrentPage('task_form');
                      }}
                      onDeleteTask={handleDeleteTask}
                      onToggleStatus={handleToggleTaskStatus}
                    />
                  )}

                  {currentPage === 'task_form' && (
                    <TaskFormView
                      taskToEdit={taskToEdit}
                      onSave={(taskData) => {
                        if (taskToEdit) {
                          handleUpdateTask(taskData);
                        } else {
                          handleCreateTask(taskData);
                        }
                      }}
                      onCancel={() => {
                        setTaskToEdit(null);
                        setCurrentPage('tasks');
                      }}
                    />
                  )}

                  {currentPage === 'doctors' && (
                    <DoctorsView
                      doctors={doctors}
                      appointments={appointments}
                      currentUser={currentUser}
                      onAddDoctor={handleAddDoctor}
                      onUpdateDoctor={handleUpdateDoctor}
                      onDeleteDoctor={handleDeleteDoctor}
                      onBookAppointment={handleBookAppointment}
                      onCancelAppointment={handleCancelAppointment}
                    />
                  )}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* COMPACT ACADEMIC FOOTER */}
        <footer className="mt-8 border-t border-slate-200 dark:border-slate-800 py-4 text-center text-[10px] text-slate-400 max-w-7xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4">
            <div>
              <strong>Doctor Appointment Portal (MediBook)</strong> · CSC 421 Mobile & Web Architecture Project
            </div>
            <div>
              Group Members: <em>Naasir Abdi, Fatima Omar, Ali Mohamed</em>
            </div>
          </div>
        </footer>

        {/* NOTIFICATION TOAST POPUP */}
        <Notification toast={toast} onClose={() => setToast(null)} />
      </div>
    </div>
  );
}
