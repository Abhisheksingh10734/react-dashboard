# Employee Management Dashboard

A responsive role-based Employee Management Dashboard built with React, Context API, Tailwind CSS, and Local Storage authentication.

This project provides separate dashboard experiences for Admin and Employee users. Authentication is managed through React Context, and user sessions persist across page refreshes using browser local storage.

---

# Features

## Authentication System

* Login functionality using email and password
* Context API for global authentication state management
* Persistent login using localStorage
* Logout functionality
* Invalid credential handling

---

## Role-Based Access

The application supports two roles:

### Admin

Admin users can access:

* Admin dashboard
* Employee overview
* Project statistics
* Attendance section
* Recent employee data
* Dashboard analytics cards

### Employee

Employee users can access:

* Personal dashboard
* Task overview
* Attendance information
* Assigned projects
* Personal profile area

---

## Dashboard Features

### Admin Dashboard

* Responsive sidebar navigation
* Search bar
* Statistics cards
* Employee table
* Dynamic profile avatar
* Dark theme UI
* Logout support

### Employee Dashboard

* Responsive sidebar navigation
* Personal task tracking
* Attendance metrics
* Dynamic profile avatar
* Task table
* Dark theme UI
* Logout support

---

# Technologies Used

Frontend:

* React.js
* JavaScript (ES6+)
* Tailwind CSS

State Management:

* React Context API
* React Hooks

Authentication:

* Local Storage
* Context API

---

# Project Structure

```bash
src/
│
├── components/
│   │
│   ├── Login.jsx
│   ├── AdminDashboard.jsx
│   └── EmployeeDashboard.jsx
│
├── AuthContext.jsx
├── App.jsx
├── main.jsx
├── index.css
│
└── assets/
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd employee-dashboard
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Application runs on:

```bash
http://localhost:5173
```

---

# Default Login Credentials

### Admin Account

Email:

```text
admin@dash.com
```

Password:

```text
123
```

---

### Employee Account

Email:

```text
alex@dash.com
```

Password:

```text
456
```

---

# Authentication Flow

1. User enters credentials

2. Login form sends data to parent component

3. AuthContext validates credentials

4. Matching user is stored in Context state

5. User object is saved in localStorage

6. Based on role:

* Admin → Admin Dashboard
* Employee → Employee Dashboard

7. On refresh:

* localStorage restores session

8. On logout:

* User state clears
* localStorage clears
* User returns to login page

---

# Dynamic Features

Current dynamic functionality:

* Dynamic user name display
* Dynamic email display
* Dynamic profile avatar initials
* Role-based rendering
* Session persistence

Example:

Admin Login:

```text
Welcome Admin 👋
```

Employee Login:

```text
Welcome John 👋
```

---

# Responsive Design

The project is fully responsive:

Desktop:

* Sidebar navigation
* Dashboard cards grid
* Large table layouts

Mobile:

* Mobile top navigation
* Responsive cards
* Horizontal table scrolling
* Mobile logout button

---

# Future Improvements

Planned enhancements:

* React Router protected routes
* Backend authentication
* JWT implementation
* Database integration
* Add/Edit/Delete employees
* Task management system
* Charts and analytics
* Notifications
* Profile management
* Theme switcher
* API integration

---

# Screenshots

Add screenshots here:

```text
/screenshots/admin-dashboard.png

/screenshots/employee-dashboard.png

/screenshots/login-page.png
```

---

# Author

Abhi Singh

Built using React + Tailwind CSS