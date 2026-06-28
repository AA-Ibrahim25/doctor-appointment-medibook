import React, { useState } from 'react';
import { Search, Calendar, Stethoscope, Plus, Edit, Trash2, Shield, Clock, MapPin, Check, X, AlertCircle } from 'lucide-react';
import { Doctor, Appointment, User } from '../types';

interface DoctorsViewProps {
  doctors: Doctor[];
  appointments: Appointment[];
  currentUser: User;
  onAddDoctor: (doc: Omit<Doctor, 'id' | 'avatarInitials'>) => void;
  onUpdateDoctor: (doc: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
  onBookAppointment: (appt: Omit<Appointment, 'id' | 'userId'>) => void;
  onCancelAppointment: (appt: Appointment) => void;
}

export default function DoctorsView({
  doctors,
  appointments,
  currentUser,
  onAddDoctor,
  onUpdateDoctor,
  onDeleteDoctor,
  onBookAppointment,
  onCancelAppointment
}: DoctorsViewProps) {
  const [activeTab, setActiveTab] = useState<'directory' | 'appointments'>('directory');
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  // Admin states for Doctor CRUD
  const [showAddDocForm, setShowAddDocForm] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Doctor | null>(null);

  // Doctor Form Fields
  const [docName, setDocName] = useState('');
  const [docSpec, setDocSpec] = useState('');
  const [docHosp, setDocHosp] = useState('');
  const [docAvail, setDocAvail] = useState(true);

  // Booking states
  const [bookingDoc, setBookingDoc] = useState<Doctor | null>(null);
  const [bookingDate, setBookingDate] = useState('');

  const isAdmin = currentUser.role === 'Admin';

  // Get unique specialties
  const specialties = ['All', ...new Set(doctors.map(d => d.specialty))];

  // Filter Doctors
  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpec = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
    const matchesAvail = availabilityFilter === 'All' ||
                         (availabilityFilter === 'Available' && doc.isAvailable) ||
                         (availabilityFilter === 'Unavailable' && !doc.isAvailable);
    return matchesSearch && matchesSpec && matchesAvail;
  });

  const handleOpenAddDoc = () => {
    setDocName('');
    setDocSpec('General Practitioner');
    setDocHosp('Mogadishu General Hospital');
    setDocAvail(true);
    setShowAddDocForm(true);
    setEditingDoc(null);
  };

  const handleOpenEditDoc = (doc: Doctor) => {
    setDocName(doc.name.replace('Dr. ', ''));
    setDocSpec(doc.specialty);
    setDocHosp(doc.hospital);
    setDocAvail(doc.isAvailable);
    setEditingDoc(doc);
    setShowAddDocForm(true);
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    const formattedName = docName.startsWith('Dr. ') ? docName : `Dr. ${docName}`;

    if (editingDoc) {
      onUpdateDoctor({
        ...editingDoc,
        name: formattedName,
        specialty: docSpec,
        hospital: docHosp,
        isAvailable: docAvail
      });
    } else {
      onAddDoctor({
        name: formattedName,
        specialty: docSpec,
        hospital: docHosp,
        isAvailable: docAvail
      });
    }

    setShowAddDocForm(false);
    setEditingDoc(null);
  };

  const handleStartBooking = (doc: Doctor) => {
    setBookingDoc(doc);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    const tzOffset = tomorrow.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(tomorrow.getTime() - tzOffset)).toISOString().slice(0, 16);
    setBookingDate(localISOTime);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDoc || !bookingDate) return;

    onBookAppointment({
      doctorId: bookingDoc.id,
      doctorName: bookingDoc.name,
      doctorSpecialty: bookingDoc.specialty,
      hospital: bookingDoc.hospital,
      date: bookingDate,
      status: 'Upcoming'
    });

    setBookingDoc(null);
  };

  const formatDateTime = (isoStr: string) => {
    try {
      return new Date(isoStr).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="space-y-4" id="doctors-page-container">
      {/* Page Title & Tab Switching */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            MediBook Doctors Directory & Appointments
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Search specialized physicians and book medical appointments instantly</p>
        </div>

        {/* Action button & Tabs */}
        <div className="flex items-center gap-2 self-start md:self-center">
          <div className="bg-slate-100 dark:bg-slate-900 p-1 rounded-lg flex">
            <button
              onClick={() => setActiveTab('directory')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                activeTab === 'directory'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              Doctors Directory
            </button>
            <button
              onClick={() => setActiveTab('appointments')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all relative ${
                activeTab === 'appointments'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              My Bookings
              {appointments.filter(a => a.status === 'Upcoming').length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {appointments.filter(a => a.status === 'Upcoming').length}
                </span>
              )}
            </button>
          </div>

          {isAdmin && activeTab === 'directory' && (
            <button
              onClick={handleOpenAddDoc}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-all shadow-md"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Doctor
            </button>
          )}
        </div>
      </div>

      {activeTab === 'directory' ? (
        <>
          {/* Filters Row */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search */}
            <div className="relative md:col-span-6">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="doc-search"
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search doctors by name or specialty..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {/* Specialty filter */}
            <div className="md:col-span-3">
              <select
                id="doc-spec-filter"
                value={specialtyFilter}
                onChange={e => setSpecialtyFilter(e.target.value)}
                className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-slate-950 dark:text-white"
              >
                <option value="All">All Specialties</option>
                {specialties.filter(s => s !== 'All').map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            {/* Availability filter */}
            <div className="md:col-span-3">
              <select
                id="doc-avail-filter"
                value={availabilityFilter}
                onChange={e => setAvailabilityFilter(e.target.value)}
                className="w-full px-2 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-slate-950 dark:text-white"
              >
                <option value="All">All Availability</option>
                <option value="Available">🟢 Available Now</option>
                <option value="Unavailable">🔴 Unavailable</option>
              </select>
            </div>
          </div>

          {/* Doctor Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDoctors.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center md:col-span-2">
                <AlertCircle className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">No Doctors matched filters</h3>
                <p className="text-[11px] text-slate-400 mt-1">Try resetting the specialty dropdown or search text.</p>
              </div>
            ) : (
              filteredDoctors.map(doc => (
                <div
                  key={doc.id}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex gap-4 hover:shadow-sm transition-all"
                  id={`doc-card-${doc.id}`}
                >
                  {/* Doctor Avatar */}
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm flex-shrink-0 border border-blue-200 dark:border-blue-900 shadow-inner">
                    {doc.avatarInitials}
                  </div>

                  {/* Doctor Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{doc.name}</h4>
                        <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">{doc.specialty}</p>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1.5 ${
                        doc.isAvailable
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900'
                          : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-100 dark:border-rose-900'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${doc.isAvailable ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {doc.isAvailable ? 'Available' : 'Unavailable'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{doc.hospital}</span>
                    </div>

                    {/* Quick booking & Admin CRUD */}
                    <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                      {/* Booking Action */}
                      <button
                        onClick={() => handleStartBooking(doc)}
                        disabled={!doc.isAvailable}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                          doc.isAvailable
                            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book Appointment
                      </button>

                      {/* Admin Controls */}
                      {isAdmin && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenEditDoc(doc)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-colors"
                            title="Edit doctor details"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remove Dr. ${doc.name} from the medical roster?`)) {
                                onDeleteDoctor(doc.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-colors"
                            title="Delete doctor"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        /* APPOINTMENTS HISTORY TAB */
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-3">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-700">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">My Consultation History</h3>
            <p className="text-[10px] text-slate-400">View and manage scheduled consultation appointments</p>
          </div>

          <div className="space-y-3">
            {appointments.length === 0 ? (
              <div className="py-8 text-center text-slate-400">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                <p className="text-xs font-semibold">No appointments scheduled yet</p>
                <button
                  onClick={() => setActiveTab('directory')}
                  className="mt-2 text-xs text-blue-600 font-bold dark:text-blue-400 hover:underline"
                >
                  Book your first appointment now
                </button>
              </div>
            ) : (
              appointments.slice().reverse().map(appt => (
                <div
                  key={appt.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700/50 rounded-xl"
                  id={`appt-row-${appt.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-lg flex-shrink-0 mt-0.5">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">{appt.doctorName}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{appt.doctorSpecialty} · {appt.hospital}</p>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formatDateTime(appt.date)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 justify-between sm:justify-end border-t sm:border-none pt-2.5 sm:pt-0 mt-1 sm:mt-0">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      appt.status === 'Upcoming'
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-200'
                        : appt.status === 'Completed'
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-200'
                    }`}>
                      {appt.status}
                    </span>

                    {appt.status === 'Upcoming' && (
                      <button
                        onClick={() => {
                          if (confirm('Cancel this consultation appointment?')) {
                            onCancelAppointment(appt);
                          }
                        }}
                        className="flex items-center gap-1 py-1 px-2 text-[10px] font-bold border border-rose-200 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950/40 text-rose-600 rounded-lg transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ADMIN ADD/EDIT DOCTOR MODAL FORM */}
      {showAddDocForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-blue-600" />
                {editingDoc ? `Edit Doctor Profile` : 'Add New Physician'}
              </h3>
              <button
                onClick={() => setShowAddDocForm(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">Doctor's Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-xs text-slate-400 font-semibold">Dr.</span>
                  <input
                    type="text"
                    required
                    value={docName}
                    onChange={e => setDocName(e.target.value)}
                    placeholder="Ali Abdi"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">Medical Specialty</label>
                <input
                  type="text"
                  required
                  value={docSpec}
                  onChange={e => setDocSpec(e.target.value)}
                  placeholder="e.g. Cardiologist, Dentist, Pediatrician"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">Affiliated Hospital</label>
                <input
                  type="text"
                  required
                  value={docHosp}
                  onChange={e => setDocHosp(e.target.value)}
                  placeholder="e.g. City Medical Center"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-xs font-semibold text-slate-800 dark:text-white block">Availability Status</span>
                  <span className="text-[10px] text-slate-400">Can patients book consultations with this doctor now?</span>
                </div>
                <input
                  type="checkbox"
                  checked={docAvail}
                  onChange={e => setDocAvail(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowAddDocForm(false)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save Physician
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* APPOINTMENT BOOKING DIALOG */}
      {bookingDoc && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                Book Medical Appointment
              </h3>
              <button
                onClick={() => setBookingDoc(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-100 dark:border-blue-900/50 flex gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-200 dark:bg-blue-950 text-blue-800 dark:text-blue-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                {bookingDoc.avatarInitials}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">{bookingDoc.name}</h4>
                <p className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">{bookingDoc.specialty}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{bookingDoc.hospital}</p>
              </div>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block">Select Appointment Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={bookingDate}
                  onChange={e => setBookingDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setBookingDoc(null)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
