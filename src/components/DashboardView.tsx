import React, { useState } from 'react';
import { ClipboardCheck, Clock, CalendarRange, Stethoscope, Plus, ClipboardList, Eye, CheckCircle2, Circle } from 'lucide-react';
import { Task, Doctor, Appointment, User } from '../types';

interface DashboardViewProps {
  currentUser: User;
  tasks: Task[];
  doctors: Doctor[];
  appointments: Appointment[];
  onNavigateToTasks: () => void;
  onNavigateToDoctors: () => void;
  onNavigateToAppointments: () => void;
  onAddTask: () => void;
  onAddDoctor: () => void;
  onEditTask: (task: Task) => void;
  onToggleTaskStatus: (taskId: string) => void;
  onEditDoctor: (doc: Doctor) => void;
}

export default function DashboardView({
  currentUser,
  tasks,
  doctors,
  appointments,
  onNavigateToTasks,
  onNavigateToDoctors,
  onNavigateToAppointments,
  onAddTask,
  onAddDoctor,
  onEditTask,
  onToggleTaskStatus,
  onEditDoctor
}: DashboardViewProps) {
  const [docTab, setDocTab] = useState<'All' | 'Available' | 'Unavailable'>('All');

  const isAdmin = currentUser.role === 'Admin';

  // Calculations for KPIs
  const totalTasksCount = tasks.length;
  const pendingTasksCount = tasks.filter(t => t.status === 'Pending').length;
  const activeAppointmentsCount = appointments.filter(a => a.status === 'Upcoming').length;
  const totalDoctorsCount = doctors.length;
  const availableDoctorsCount = doctors.filter(d => d.isAvailable).length;

  // Filter doctors for the sidebar card
  const filteredDoctors = doctors.filter(d => {
    if (docTab === 'Available') return d.isAvailable;
    if (docTab === 'Unavailable') return !d.isAvailable;
    return true;
  });

  // Sort and limit tasks to recent 4
  const recentTasks = tasks.slice(0, 4);

  // Filter appointments to upcoming 3
  const upcomingAppointments = appointments
    .filter(a => a.status === 'Upcoming' || a.status === 'Completed')
    .slice(0, 3);

  const getPriorityBadgeClass = (priority: 'High' | 'Medium' | 'Low') => {
    switch (priority) {
      case 'High': return 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-900';
      case 'Medium': return 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900';
      case 'Low': return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900';
    }
  };

  const getStatusBadgeClass = (status: 'Pending' | 'In Progress' | 'Done') => {
    switch (status) {
      case 'Pending': return 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-900';
      case 'In Progress': return 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-900';
      case 'Done': return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900';
    }
  };

  const formatApptDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6" id="dashboard-view-wrapper">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-cards-grid">
        {/* KPI: Total Tasks */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
            <ClipboardCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Total Tasks</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">{totalTasksCount}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
            Across all priorities
          </div>
        </div>

        {/* KPI: Pending */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
            <Clock className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            <span>Pending Tasks</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">{pendingTasksCount}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
            Requires your attention
          </div>
        </div>

        {/* KPI: Appointments */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
            <CalendarRange className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Appointments</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">{activeAppointmentsCount}</div>
          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
            Upcoming consultations
          </div>
        </div>

        {/* KPI: Doctors */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm hover:shadow transition-shadow">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
            <Stethoscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Physicians</span>
          </div>
          <div className="text-2xl font-black text-slate-800 dark:text-white">{totalDoctorsCount}</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
            {availableDoctorsCount} available now
          </div>
        </div>
      </div>

      {/* Two Column Grid: Recent Tasks & Doctor Availability */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card: Recent Tasks */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col h-full shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-blue-600" />
                Recent Tasks
              </h3>
              <p className="text-[10px] text-slate-400">Your scheduled healthcare routines</p>
            </div>
            <button
              onClick={onNavigateToTasks}
              className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              See all
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 space-y-2.5">
            {recentTasks.length === 0 ? (
              <div className="py-8 text-center text-slate-400 dark:text-slate-500">
                <p className="text-xs font-semibold">No tasks scheduled</p>
                <button
                  onClick={onAddTask}
                  className="text-xs text-blue-600 font-bold dark:text-blue-400 hover:underline mt-1"
                >
                  Create one now
                </button>
              </div>
            ) : (
              recentTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                >
                  <button
                    onClick={() => onToggleTaskStatus(task.id)}
                    className="text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    {task.status === 'Done' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-xs font-bold text-slate-800 dark:text-white truncate ${task.status === 'Done' ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                      {task.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 truncate">{task.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-black tracking-wider uppercase ${getPriorityBadgeClass(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-black tracking-wider uppercase ${getStatusBadgeClass(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Card: Doctor Availability */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col h-full shadow-sm">
          <div className="flex items-center justify-between pb-2 mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                Doctor Availability
              </h3>
              <p className="text-[10px] text-slate-400">Quick-status medical directory</p>
            </div>
            {isAdmin ? (
              <button
                onClick={onAddDoctor}
                className="flex items-center gap-1 px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold transition-all shadow-sm"
              >
                <Plus className="w-3 h-3" />
                Add doctor
              </button>
            ) : (
              <button
                onClick={onNavigateToDoctors}
                className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Book
              </button>
            )}
          </div>

          {/* Availability Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-700 mb-3 text-[11px]">
            {(['All', 'Available', 'Unavailable'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setDocTab(tab)}
                className={`pb-1.5 px-3 font-semibold transition-all border-b-2 -mb-px ${
                  docTab === tab
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                {tab === 'All' ? `All (${doctors.length})` : tab === 'Available' ? `Available (${availableDoctorsCount})` : `Unavailable (${doctors.length - availableDoctorsCount})`}
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {filteredDoctors.map(doc => (
              <div
                key={doc.id}
                className="flex items-center justify-between gap-3 p-2 border-b border-slate-100 dark:border-slate-700/40 last:border-0"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {doc.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{doc.name}</h4>
                    <p className="text-[10px] text-slate-400 truncate">{doc.specialty}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    doc.isAvailable
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40'
                      : 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900/40'
                  }`}>
                    <span className={`w-1 h-1 rounded-full ${doc.isAvailable ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    {doc.isAvailable ? 'Available' : 'Offline'}
                  </span>

                  <button
                    onClick={() => {
                      if (isAdmin) {
                        onEditDoctor(doc);
                      } else {
                        onNavigateToDoctors(); // Leads user to schedule
                      }
                    }}
                    className="text-[10px] font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300"
                  >
                    {isAdmin ? 'Edit' : 'Book'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card: Upcoming appointments */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <CalendarRange className="w-4 h-4 text-purple-600" />
              Upcoming Appointments
            </h3>
            <p className="text-[10px] text-slate-400">Scheduled clinical consults</p>
          </div>
          <button
            onClick={onNavigateToAppointments}
            className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View all history →
          </button>
        </div>

        <div className="space-y-3">
          {upcomingAppointments.length === 0 ? (
            <div className="py-6 text-center text-slate-400">
              <p className="text-xs font-semibold">No medical consultations scheduled</p>
              <button
                onClick={onNavigateToDoctors}
                className="text-xs text-blue-600 font-bold dark:text-blue-400 hover:underline mt-1"
              >
                Schedule an appointment now
              </button>
            </div>
          ) : (
            upcomingAppointments.map(appt => (
              <div
                key={appt.id}
                className="flex items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="text-[10px] font-bold font-mono text-slate-500 dark:text-slate-400 w-24 flex-shrink-0">
                    {formatApptDate(appt.date)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{appt.doctorName}</h4>
                    <p className="text-[10px] text-slate-400 truncate">{appt.doctorSpecialty} · {appt.hospital}</p>
                  </div>
                </div>

                <span className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full ${
                  appt.status === 'Upcoming'
                    ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-200'
                    : appt.status === 'Completed'
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-200'
                }`}>
                  {appt.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
