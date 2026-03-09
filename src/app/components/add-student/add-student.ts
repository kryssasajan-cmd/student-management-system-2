import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, MatIconModule],
  templateUrl: './add-student.html',
  styles: `
    .form-wrapper {
      display: flex;
      justify-content: center;
      padding: 20px 0;
    }
    .add-student-form {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 500px;
    }
    .form-inner {
      padding: 40px;
    }
    mat-form-field { width: 100%; margin-bottom: 10px; }
  `
})
export class AddStudentComponent {
  student: Partial<Student> = {
    name: '',
    email: '',
    department: '',
    enrolledCourses: []
  };

  constructor(
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  onSubmit(): void {
    const newStudent = { ...this.student, id: Math.floor(Math.random() * 1000) + 3 } as Student;
    this.studentService.addStudent(newStudent).subscribe(() => {
      this.snackBar.open('Student Added Successfully! (Template-Driven Form)', 'Close', {
        duration: 3000
      });
      this.router.navigate(['/students']);
    });
  }
}
