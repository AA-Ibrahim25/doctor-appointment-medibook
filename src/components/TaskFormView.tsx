import React, { useState, useEffect } from 'react';
import { ClipboardList, Calendar, Check, X, Bookmark, Activity } from 'lucide-react';
import { Task, Priority, TaskStatus } from '../types';

interface TaskFormViewProps {
  taskToEdit?: Task | null;
  onSave: (taskData: { title: string; description: string; priority: Priority; status: TaskStatus; dueDate: string }) => void;
  onCancel: () => void;
}

export default function TaskFormView({
  taskToEdit,
  onSave,
  onCancel
}: TaskFormViewProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setPriority(taskToEdit.priority);
      setStatus(taskToEdit.status);
      setDueDate(taskToEdit.dueDate);
    } else {
      // Set a default due date of tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0);
      const tzOffset = tomorrow.getTimezoneOffset() * 60000; //offset in milliseconds
      const localISOTime = (new Date(tomorrow.getTime() - tzOffset)).toISOString().slice(0, 16);
      setDueDate(localISOTime);
    }
  }, [taskToEdit]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!title.trim()) {
      newErrors.title = 'Task Title is required';
    } else if (title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due Date and Time is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      title,
      description,
      priority,
      status,
      dueDate
    });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg p-6 max-w-xl mx-auto" id="task-form-container">
      <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100 dark:border-slate-700">
        <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
          <ClipboardList className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            {taskToEdit ? 'Edit Healthcare Task' : 'Add New Task'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {taskToEdit ? 'Modify your medical task details below' : 'Schedule a new activity, treatment, or medical task'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title TextFormField */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Task Title <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Activity className="w-4 h-4" />
            </span>
            <input
              id="task-title-field"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Refill Heart Medication"
              className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-all dark:bg-slate-950 dark:text-white ${
                errors.title
                  ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                  : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
              }`}
            />
          </div>
          {errors.title && (
            <p className="text-xs text-rose-500 mt-0.5">{errors.title}</p>
          )}
        </div>

        {/* Description TextField */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Description / Instructions <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="task-desc-field"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="e.g. Check blood pressure first, take 1 tablet with a full glass of water after breakfast"
            rows={3}
            className={`w-full px-3 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-all dark:bg-slate-950 dark:text-white ${
              errors.description
                ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
            }`}
          />
          {errors.description && (
            <p className="text-xs text-rose-500 mt-0.5">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Priority dropdown button */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Priority Level
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Bookmark className="w-4 h-4" />
              </span>
              <select
                id="task-priority-dropdown"
                value={priority}
                onChange={e => setPriority(e.target.value as Priority)}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500 focus:outline-none dark:bg-slate-950 dark:text-white appearance-none"
              >
                <option value="High">🔴 High Priority</option>
                <option value="Medium">🟡 Medium Priority</option>
                <option value="Low">🟢 Low Priority</option>
              </select>
            </div>
          </div>

          {/* Status dropdown button */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Status
            </label>
            <select
              id="task-status-dropdown"
              value={status}
              onChange={e => setStatus(e.target.value as TaskStatus)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500 focus:outline-none dark:bg-slate-950 dark:text-white"
            >
              <option value="Pending">🕒 Pending</option>
              <option value="In Progress">⚡ In Progress</option>
              <option value="Done">✅ Done</option>
            </select>
          </div>
        </div>

        {/* Due Date & Time Picker */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
            Due Date & Time <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Calendar className="w-4 h-4" />
            </span>
            <input
              id="task-duedate-picker"
              type="datetime-local"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:outline-none transition-all dark:bg-slate-950 dark:text-white ${
                errors.dueDate
                  ? 'border-rose-500 focus:ring-rose-200 focus:border-rose-500'
                  : 'border-slate-300 dark:border-slate-700 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
              }`}
            />
          </div>
          {errors.dueDate && (
            <p className="text-xs text-rose-500 mt-0.5">{errors.dueDate}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors focus:outline-none"
            id="task-form-cancel-button"
          >
            <X className="w-3.5 h-3.5" />
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all focus:outline-none"
            id="task-form-submit-button"
          >
            <Check className="w-3.5 h-3.5" />
            {taskToEdit ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  );
}
