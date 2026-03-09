# Student Course Enrollment and Management System

A professional Student Course Enrollment and Management System built with **Angular 17**, **TypeScript**, and **Angular Material**.

## 🚀 Features

- **Student Management**: View, filter, and add students.
  - *Template-Driven Form*: Used for adding new students with real-time validation.
- **Course Catalog**: Browse available courses with dynamic seat availability status.
  - *Custom Directives*: Highlights courses with limited seats.
- **Enrollment System**: Enroll students in courses.
  - *Reactive Forms*: Robust enrollment flow with validation and success notifications.
- **Route Protection**: Enrollment dashboard is secured using a mock `AuthGuard`.
- **Search & Filter**: Custom `FilterPipe` for searching students by name.
- **Responsive Design**: Clean and interactive UI powered by Angular Material.

## 🛠️ Project Architecture

- **Framework**: Angular 17 (Standalone Components)
- **Styling**: Angular Material (Indigo-Pink Theme)
- **State Management**: Angular Services & RxJS Observables
- **Data Source**: Mock JSON data (`public/data/db.json`)

## 📋 Prerequisites

- **Node.js**: v18.x or higher
- **NPM**: v9.x or higher
- **Angular CLI**: `npm install -g @angular/cli`

## 🏃 Getting Started

1. **Clone the project**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm start
   ```
4. **Access the app**: Navigate to `http://localhost:4200` in your browser.

## 📂 Repository Structure

When uploading to GitHub, ensure the following files and folders are included:

- `src/`: Main application source code.
- `public/`: Assets and mock data (`db.json`).
- `angular.json`: Workspace configuration.
- `package.json`: Project dependencies and scripts.
- `tsconfig.*`: TypeScript configuration files.
- `.gitignore`: Ensures `node_modules` and cache are not uploaded.
- `README.md`: Project documentation.

---
*Created as a part of an Angular & TypeScript Development Objective.*
