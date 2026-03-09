import { Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list/student-list';
import { CourseListComponent } from './components/course-list/course-list';
import { EnrollStudentComponent } from './components/enroll-student/enroll-student';
import { AddStudentComponent } from './components/add-student/add-student';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'students', component: StudentListComponent },
  { path: 'students/add', component: AddStudentComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'enroll', component: EnrollStudentComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/students', pathMatch: 'full' }
];
