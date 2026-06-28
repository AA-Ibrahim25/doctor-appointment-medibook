export type Priority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'In Progress' | 'Done';
export type AppointmentStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'Admin' | 'User';
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  isAvailable: boolean;
  avatarInitials: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  hospital: string;
  date: string;
  status: AppointmentStatus;
}
