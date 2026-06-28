# Doctor Appointment & Healthcare Task Manager (MediBook Portal)

Welcome to the **MediBook Healthcare Portal**, an academic web application designed to fulfill the CSC 421 Mobile & Web Architecture group project assignment. 

This application serves as a comprehensive medical coordinator, enabling users to log daily tasks (e.g., medications, workouts, clinical procedures) and book consults with specialized doctors, while presenting a visual design aligned with the requested dashboard prototype.

---

## 👥 Group Project Details

* **Course**: CSC 421: Mobile & Web App Architecture
* **Academic Term**: Summer 2026
* **Project Name**: Doctor Appointment & Everyday Activities Portal (MediBook Redesign)
* **Grading Value**: 20 Points
* **Submission Deadline**: June 27 – June 29, 2026

### 📝 Group Members
1. **Naasir Abdi** (Group Leader & Full-Stack Developer) - ID: `202304859`
2. **Fatima Omar** (Frontend & Logic Engineer) - ID: `202304911`
3. **Ali Mohamed** (UI/UX Designer & Documenter) - ID: `202304103`

---

## 🚀 Key Features & Functionalities

1. **Academic Cover Page**
   * Built-in Project Cover Sheet showing Course Title, Submission window, complete Group roster, and a **Grading Criteria Checklist** to verify rubric compliance.

2. **Durable User Authentication (Authentication & Security)**
   * User login and sign-up pages.
   * Session-persistent user registration.
   * **Role-Based Access Control**: Choose between registering as a **Patient (User)** or a **Healthcare Admin (Admin)**. Admins gain permissions to create, edit, or delete doctors from the directory database.

3. **Dashboard Activity Overview (Dashboard Page)**
   * Dynamic personalized welcome card greeting the user by name with real-time dates.
   * **KPI Progress Indicators**: Track Total Tasks, Pending Tasks, Scheduled Consultation Appointments, and Live Doctor Count instantly.
   * Quick-views of recent activities, interactive checklist toggling, doctor availability tabs, and consultation histories.

4. **Activities Task Board (Add/Edit Task Page & Tasks View)**
   * Fully-functional **Create, Read, Update, and Delete (CRUD)** operations for daily activities.
   * Interactive status checklist toggling (click to mark as complete/pending directly).
   * **Filters & Search**: Fast text filtering (matches task titles/descriptions) and select filters to narrow by Priority (High, Medium, Low) and Status (Pending, In Progress, Done).
   * Form validations, datepickers, and visual importance badges.

5. **Doctor Consultation Directory (Special Selected Topic Page)**
   * Dedicated topic screen designed for **Doctor Appointments**.
   * Browse fully populated physician directory cards. Filter doctors by Specialty or Live Availability.
   * **Appointment Booking Flow**: Select a doctor, pick a date & time using standard datepickers, and book!
   * **Admin-exclusive CRUD Controls**: Add new doctors, modify doctor availability/specialties/hospitals, or delete inactive doctor profiles from the master catalog.
   * **My Bookings History**: Interactive list tracking consultation dates, specialties, hospitals, and statuses with full "Cancel Booking" logic.

6. **Premium Custom Additions**
   * **Dark / Light Theme Selection**: Full togglable light-to-dark color-mode transformation.
   * **Snackbar Alert Notifications**: Interactive toast alerts that fly in to confirm successful operations (e.g. "Task Refilled!", "Appointment Confirmed 🎉") and handle form errors.
   * **Grading Quick-Fill**: Rapid credential filler buttons on the Login page to instantly test Admin (Naasir Abdi) or Patient (John Doe) profiles.

---

## 💾 Database Configuration (Durable Local Database Layer)

In compliance with the database requirements, the application utilizes a robust, state-driven, schema-conforming **TypeScript Database Adapter (`/src/db.ts`)** backed by **`localStorage`**:
* **Durable Persistence**: All accounts, tasks, doctor rosters, and appointments are stored locally in the browser's persistent sandbox database. Data remains intact even after browser reloads or computer restarts.
* **Seeded Initial Data**: To provide a rich grading experience, the database auto-populates on first run with the exact mock records and doctors shown in your design mockup.
* **Separation of Concerns**: Built as a standard modular service with separate collections for `users`, `tasks`, `doctors`, and `appointments`.

---

## 🛠️ Setup and Installation Instructions

To run the application locally on your computer, follow these simple steps:

### Prerequisites
* Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).
* Ensure you have `npm` or `yarn` package managers.

### Instructions

1. **Extract Project files**:
   ```bash
   unzip doctor_appointment_medibook.zip
   cd doctor_appointment_medibook
   ```

2. **Install Dependencies**:
   Install all React, Vite, and Lucide package modules:
   ```bash
   npm install
   ```

3. **Run Dev Mode (Local Server)**:
   Launch the development server:
   ```bash
   npm run dev
   ```
   Open your browser to the local URL (usually `http://localhost:3000` or `http://localhost:5173`) to view and interact with the application.

4. **Production Build**:
   Compile the optimized static build for distribution:
   ```bash
   npm run build
   ```
   The compiled output will be generated inside the `/dist` directory.

---

## 📱 Running the Project in Android Studio (Capacitor Integration)

To make this web portal run on Android as a high-performance native application, we have integrated **CapacitorJS**. You can generate a native Android studio project using your React/Vite assets by following these steps:

### Prerequisites for Android Development
* Download and install [Android Studio](https://developer.android.com/studio).
* Ensure you have the Android SDK, Android SDK Platform-Tools, and an Android Virtual Device (Emulator) or a physical Android device configured with USB debugging enabled.

### Steps to Run in Android Studio

1. **Build the Web Project**:
   Capacitor runs on the compiled distribution code. Generate the static `/dist` directory:
   ```bash
   npm run build
   ```

2. **Add the Android Platform**:
   Create the native Android project folder:
   ```bash
   npm run cap:add
   ```
   *This initializes a native `/android` directory containing the full Gradle build pipeline, ready for Android Studio.*

3. **Sync Assets to Android**:
   Copy the compiled React bundles and static assets into your native Android wrapper assets:
   ```bash
   npm run cap:sync
   ```

4. **Open in Android Studio**:
   Launch the project inside Android Studio:
   ```bash
   npm run cap:open
   ```
   *This will automatically launch Android Studio and load the Android folder.*

5. **Run the App**:
   * Wait for Gradle to finish syncing inside Android Studio.
   * Select your virtual device (emulator) or connected USB physical device.
   * Click the green **Run (Play button)** in Android Studio.
   * The app will run on your mobile device as a smooth, high-fidelity app wrapper!

---

## 🐙 How to Put Your Project on GitHub

To publish this project to GitHub to show it off, build a portfolio, or collaborate, follow these standard steps:

1. **Create a Repository on GitHub**:
   * Go to [github.com](https://github.com) and click **New** to create a repository.
   * Give it a name (e.g., `doctor-appointment-medibook`).
   * Do **NOT** initialize with a README, `.gitignore`, or License (as they are already provided in this project).

2. **Initialize Local Git**:
   Open a terminal in the project directory and run:
   ```bash
   git init
   ```

3. **Stage and Commit Files**:
   Stage your code and commit them:
   ```bash
   git add .
   git commit -m "feat: initial commit of MediBook Doctor Appointment & Task Portal"
   ```

4. **Link Local Repository to GitHub**:
   Copy the remote repository URL from your GitHub page and run:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/doctor-appointment-medibook.git
   ```
   *(Be sure to replace `YOUR_GITHUB_USERNAME` with your actual username).*

5. **Push to GitHub**:
   Push your code to the `main` branch:
   ```bash
   git push -u origin main
   ```
   Now, your code is live on GitHub!

