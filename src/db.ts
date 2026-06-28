import { Task, Doctor, Appointment, User } from './types';

// Default initial doctors as per mockup
const DEFAULT_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Ali Abdi',
    specialty: 'Dentist',
    hospital: 'Mogadishu General Hospital',
    isAvailable: true,
    avatarInitials: 'AA'
  },
  {
    id: 'doc-2',
    name: 'Dr. Fatima Omar',
    specialty: 'Cardiologist',
    hospital: 'City Medical Center',
    isAvailable: true,
    avatarInitials: 'FO'
  },
  {
    id: 'doc-3',
    name: 'Dr. Mohamed Hassan',
    specialty: 'Neurologist',
    hospital: 'City Medical Center',
    isAvailable: false,
    avatarInitials: 'MH'
  },
  {
    id: 'doc-4',
    name: 'Dr. Nadia Ahmed',
    specialty: 'Pediatrician',
    hospital: "Children's Clinic",
    isAvailable: true,
    avatarInitials: 'NA'
  }
];

// Default initial tasks
const DEFAULT_TASKS = (userId: string): Task[] => [
  {
    id: 'task-1',
    userId,
    title: 'Take morning medication',
    description: 'Hypertension tablet with food',
    priority: 'High',
    status: 'Pending',
    dueDate: '2026-06-27T08:00'
  },
  {
    id: 'task-2',
    userId,
    title: 'Blood test results review',
    description: 'Check cholesterol and glucose counts',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: '2026-06-28T10:30'
  },
  {
    id: 'task-3',
    userId,
    title: '30 min morning walk',
    description: 'Cardio routine in the park',
    priority: 'Low',
    status: 'Done',
    dueDate: '2026-06-26T07:00'
  },
  {
    id: 'task-4',
    userId,
    title: 'Refill prescription',
    description: 'Contact pharmacy for medication refill',
    priority: 'High',
    status: 'Pending',
    dueDate: '2026-06-29T16:00'
  }
];

// Default initial appointments
const DEFAULT_APPOINTMENTS = (userId: string): Appointment[] => [
  {
    id: 'appt-1',
    userId,
    doctorId: 'doc-1',
    doctorName: 'Dr. Ali Abdi',
    doctorSpecialty: 'Dentist',
    hospital: 'Mogadishu General Hospital',
    date: '2026-06-27T09:00',
    status: 'Upcoming'
  },
  {
    id: 'appt-2',
    userId,
    doctorId: 'doc-2',
    doctorName: 'Dr. Fatima Omar',
    doctorSpecialty: 'Cardiologist',
    hospital: 'City Medical Center',
    date: '2026-06-29T14:00',
    status: 'Upcoming'
  },
  {
    id: 'appt-3',
    userId,
    doctorId: 'doc-4',
    doctorName: 'Dr. Nadia Ahmed',
    doctorSpecialty: 'Pediatrician',
    hospital: "Children's Clinic",
    date: '2026-06-20T11:00',
    status: 'Completed'
  }
];

export const DB = {
  // --- AUTH / USER ---
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('medibook_current_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem('medibook_current_user', JSON.stringify(user));
      // Initialize defaults for this new user if they don't have tasks
      const tasks = localStorage.getItem(`medibook_tasks_${user.id}`);
      if (!tasks) {
        localStorage.setItem(`medibook_tasks_${user.id}`, JSON.stringify(DEFAULT_TASKS(user.id)));
      }
      const appts = localStorage.getItem(`medibook_appts_${user.id}`);
      if (!appts) {
        localStorage.setItem(`medibook_appts_${user.id}`, JSON.stringify(DEFAULT_APPOINTMENTS(user.id)));
      }
    } else {
      localStorage.removeItem('medibook_current_user');
    }
  },

  getRegisteredUsers(): (User & { passwordHash: string })[] {
    const usersStr = localStorage.getItem('medibook_users');
    if (!usersStr) {
      // Create a default admin/user account for testing ease
      const defaultUsers = [
        {
          id: 'user-naasir',
          email: 'naasir@medibook.com',
          name: 'Naasir Abdi',
          role: 'Admin' as const,
          passwordHash: 'password'
        },
        {
          id: 'user-patient',
          email: 'patient@medibook.com',
          name: 'John Doe',
          role: 'User' as const,
          passwordHash: 'password'
        }
      ];
      localStorage.setItem('medibook_users', JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    try {
      return JSON.parse(usersStr);
    } catch {
      return [];
    }
  },

  registerUser(name: string, email: string, passwordHash: string, role: 'Admin' | 'User' = 'Admin'): User | string {
    const users = this.getRegisteredUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return 'Email already registered';
    }
    const newUser = {
      id: 'user-' + Date.now(),
      name,
      email: email.toLowerCase(),
      role,
      passwordHash
    };
    users.push(newUser);
    localStorage.setItem('medibook_users', JSON.stringify(users));

    // Return User structure (without passwordHash)
    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    };
  },

  // --- TASKS ---
  getTasks(userId: string): Task[] {
    const tasksStr = localStorage.getItem(`medibook_tasks_${userId}`);
    if (!tasksStr) {
      const defaults = DEFAULT_TASKS(userId);
      localStorage.setItem(`medibook_tasks_${userId}`, JSON.stringify(defaults));
      return defaults;
    }
    try {
      return JSON.parse(tasksStr);
    } catch {
      return [];
    }
  },

  saveTasks(userId: string, tasks: Task[]) {
    localStorage.setItem(`medibook_tasks_${userId}`, JSON.stringify(tasks));
  },

  addTask(userId: string, task: Omit<Task, 'id' | 'userId'>): Task {
    const tasks = this.getTasks(userId);
    const newTask: Task = {
      ...task,
      id: 'task-' + Date.now(),
      userId
    };
    tasks.push(newTask);
    this.saveTasks(userId, tasks);
    return newTask;
  },

  updateTask(userId: string, updatedTask: Task): boolean {
    const tasks = this.getTasks(userId);
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index === -1) return false;
    tasks[index] = updatedTask;
    this.saveTasks(userId, tasks);
    return true;
  },

  deleteTask(userId: string, taskId: string): boolean {
    const tasks = this.getTasks(userId);
    const filtered = tasks.filter(t => t.id !== taskId);
    if (filtered.length === tasks.length) return false;
    this.saveTasks(userId, filtered);
    return true;
  },

  // --- DOCTORS ---
  getDoctors(): Doctor[] {
    const docsStr = localStorage.getItem('medibook_doctors');
    if (!docsStr) {
      localStorage.setItem('medibook_doctors', JSON.stringify(DEFAULT_DOCTORS));
      return DEFAULT_DOCTORS;
    }
    try {
      return JSON.parse(docsStr);
    } catch {
      return [];
    }
  },

  saveDoctors(doctors: Doctor[]) {
    localStorage.setItem('medibook_doctors', JSON.stringify(doctors));
  },

  addDoctor(doctor: Omit<Doctor, 'id' | 'avatarInitials'>): Doctor {
    const doctors = this.getDoctors();
    const initials = doctor.name
      .split(' ')
      .filter(n => n.toLowerCase() !== 'dr.' && n.toLowerCase() !== 'dr')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2) || 'DR';

    const newDoc: Doctor = {
      ...doctor,
      id: 'doc-' + Date.now(),
      avatarInitials: initials
    };
    doctors.push(newDoc);
    this.saveDoctors(doctors);
    return newDoc;
  },

  updateDoctor(updatedDoctor: Doctor): boolean {
    const doctors = this.getDoctors();
    const index = doctors.findIndex(d => d.id === updatedDoctor.id);
    if (index === -1) return false;
    doctors[index] = updatedDoctor;
    this.saveDoctors(doctors);
    return true;
  },

  deleteDoctor(doctorId: string): boolean {
    const doctors = this.getDoctors();
    const filtered = doctors.filter(d => d.id !== doctorId);
    if (filtered.length === doctors.length) return false;
    this.saveDoctors(filtered);
    return true;
  },

  // --- APPOINTMENTS ---
  getAppointments(userId: string): Appointment[] {
    const apptsStr = localStorage.getItem(`medibook_appts_${userId}`);
    if (!apptsStr) {
      const defaults = DEFAULT_APPOINTMENTS(userId);
      localStorage.setItem(`medibook_appts_${userId}`, JSON.stringify(defaults));
      return defaults;
    }
    try {
      return JSON.parse(apptsStr);
    } catch {
      return [];
    }
  },

  saveAppointments(userId: string, appointments: Appointment[]) {
    localStorage.setItem(`medibook_appts_${userId}`, JSON.stringify(appointments));
  },

  addAppointment(userId: string, appt: Omit<Appointment, 'id' | 'userId'>): Appointment {
    const appts = this.getAppointments(userId);
    const newAppt: Appointment = {
      ...appt,
      id: 'appt-' + Date.now(),
      userId
    };
    appts.push(newAppt);
    this.saveAppointments(userId, appts);
    return newAppt;
  },

  updateAppointment(userId: string, updatedAppt: Appointment): boolean {
    const appts = this.getAppointments(userId);
    const index = appts.findIndex(a => a.id === updatedAppt.id);
    if (index === -1) return false;
    appts[index] = updatedAppt;
    this.saveAppointments(userId, appts);
    return true;
  }
};
