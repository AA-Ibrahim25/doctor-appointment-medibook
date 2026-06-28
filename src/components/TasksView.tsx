import React, { useState } from 'react';
import { Search, Plus, Calendar, Edit, Trash2, Filter, AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { Task, Priority, TaskStatus } from '../types';

interface TasksViewProps {
  tasks: Task[];
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleStatus: (taskId: string) => void;
}

export default function TasksView({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleStatus
}: TasksViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Filter tasks based on Search, Priority, and Status
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const getPriorityBadgeClass = (priority: Priority) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-900';
      case 'Medium':
        return 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900';
      case 'Low':
        return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900';
    }
  };

  const getStatusBadgeClass = (status: TaskStatus) => {
    switch (status) {
      case 'Pending':
        return 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-900';
      case 'In Progress':
        return 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-900';
      case 'Done':
        return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900';
    }
  };

  const getTaskPriorityDotColor = (priority: Priority) => {
    switch (priority) {
      case 'High': return '#f43f5e';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
    }
  };

  const formatDueDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-4" id="tasks-container">
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div>
          <h2 className="text-base font-bold text-slate-800 dark:text-white">Healthcare & Everyday Tasks</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manage and coordinate medication, tests, and activity plans</p>
        </div>
        <button
          onClick={onAddTask}
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-md transition-all self-start sm:self-center"
          id="add-task-button"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Filters & Search Grid */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Search Input */}
        <div className="relative md:col-span-6">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            id="task-search-input"
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search tasks by title or description..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500 focus:outline-none dark:bg-slate-950 dark:text-white"
          />
        </div>

        {/* Priority Filter */}
        <div className="relative md:col-span-3">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="task-filter-priority"
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-slate-950 dark:text-white"
            >
              <option value="All">All Priorities</option>
              <option value="High">🔴 High Priority</option>
              <option value="Medium">🟡 Medium Priority</option>
              <option value="Low">🟢 Low Priority</option>
            </select>
          </div>
        </div>

        {/* Status Filter */}
        <div className="relative md:col-span-3">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="task-filter-status"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-slate-950 dark:text-white"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">🕒 Pending</option>
              <option value="In Progress">⚡ In Progress</option>
              <option value="Done">✅ Done</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-2.5">
        {filteredTasks.length === 0 ? (
          <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
            <AlertCircle className="w-8 h-8 mx-auto text-slate-400 dark:text-slate-500 mb-2" />
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">No tasks found</h3>
            <p className="text-[11px] text-slate-400 mt-1">Try adjusting your filters, searching for something else, or creating a new task.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div
              key={task.id}
              className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all"
              id={`task-card-${task.id}`}
            >
              {/* Checkbox toggle status */}
              <button
                onClick={() => onToggleStatus(task.id)}
                className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none"
                title={task.status === 'Done' ? 'Mark Pending' : 'Mark Done'}
              >
                {task.status === 'Done' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50 dark:fill-emerald-950/20" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </button>

              {/* Task Title & Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: getTaskPriorityDotColor(task.priority) }}
                    title={`${task.priority} Priority`}
                  />
                  <h4 className={`text-xs font-semibold text-slate-800 dark:text-white truncate ${task.status === 'Done' ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>
                    {task.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {task.description}
                </p>

                {/* Badges and Dates row */}
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${getPriorityBadgeClass(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider ${getStatusBadgeClass(task.status)}`}>
                    {task.status}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500 ml-1">
                    <Calendar className="w-3 h-3" />
                    <span>Due: {formatDueDate(task.dueDate)}</span>
                  </div>
                </div>
              </div>

              {/* Edit/Delete Actions */}
              <div className="flex items-center gap-1 ml-auto">
                <button
                  onClick={() => onEditTask(task)}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
                  title="Edit task"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this healthcare task?')) {
                      onDeleteTask(task.id);
                    }
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
                  title="Delete task"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
