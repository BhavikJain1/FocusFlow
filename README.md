# FocusFlow – AI-Powered Study & Coding Planner

**Course:** Building Web Applications with React  
**Batch:** 2029  

---

## 🎯 Problem Statement

**Who is the user?**  
The target users are university students, particularly those preparing for exams and software engineering interviews (e.g., Data Structures and Algorithms, System Design, web frameworks).

**What problem are you solving?**  
Students often juggle multiple rigorous subjects but lack a structured way to balance theoretical study with hands-on coding. Standard to-do lists fail to identify behavioral patterns like neglecting a specific subject or focusing entirely on coding while ignoring theoretical preparation.

**Why does this problem matter?**  
Time mismanagement and unbalanced study habits lead to burnout and poor exam/interview performance. FocusFlow solves this by not only allowing users to track their study and coding tasks but by generating **AI-driven behavioral insights** (e.g., warning the user if they are neglecting a specific subject or consistently missing deadlines).

---

## 🚀 Features

* **Authentication System:** Secure User Login and Signup utilizing Firebase Auth.
* **Smart Dashboard:** A central hub displaying total, pending, and completed task statistics in real time.
* **Persistent Task Management (CRUD):** 
  * Create study or coding tasks with subjects, deadlines, and priorities.
  * Read, filter, and sort tasks based on status.
  * Update tasks (mark as completed/pending).
  * Delete tasks permanently.
* **Behavioral Insights Engine:** A pseudo-AI engine that analyzes the task list and dynamically generates warnings or positive reinforcement based on the user's focus balance, missed deadlines, and neglected subjects.

---

## 🛠️ Tech Stack

* **Frontend Library:** React (Functional Components, Hooks)
* **Routing:** React Router v7 (Lazy Loading & Suspense)
* **State Management:** React Context API (`AuthContext`, `TaskContext`)
* **Backend Integration (BaaS):** Firebase (Authentication & Cloud Firestore)
* **Styling:** Tailwind CSS

---

## ⚙️ Setup Instructions

### Prerequisites
* Node.js (v18+)
* A Firebase Project with Authentication (Email/Password) and Firestore enabled.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd study-planner
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Firebase:**
   Open `src/services/firebase.js` and replace the placeholder `firebaseConfig` with your actual Firebase project credentials:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

4. **Run the Application:**
   ```bash
   npm run dev
   ```

5. **Open in Browser:**
   Navigate to `http://localhost:5173`

---

## ⚛️ React Concepts Demonstrated

* **Core:** Functional Components, Props, `useState`, `useEffect`, Conditional Rendering, Lists & Keys.
* **Intermediate:** Lifting State Up, Controlled Components, Context API.
* **Advanced:** `useMemo` (for task filtering), `useCallback` (for fetching logic), `useRef` (for auto-focusing forms), `React.lazy` and `<Suspense>` (for route-based code splitting).
