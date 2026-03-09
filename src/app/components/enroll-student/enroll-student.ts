import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { CourseService } from '../../services/course.service';
import { Student } from '../../models/student.model';
import { Course } from '../../models/course.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './enroll-student.html',
  styles: `
    .form-wrapper {
      display: flex;
      justify-content: center;
      padding: 20px 0;
    }
    .enroll-form {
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
export class EnrollStudentComponent implements OnInit {
  enrollForm: FormGroup;
  students: Student[] = [];
  courses: Course[] = [];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private courseService: CourseService,
    private snackBar: MatSnackBar
  ) {
    this.enrollForm = this.fb.group({
      studentId: ['', Validators.required],
      courseId: ['', Validators.required],
      enrollmentDate: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(data => this.students = data);
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  onSubmit(): void {
    if (this.enrollForm.valid) {
      console.log('Enrollment Data:', this.enrollForm.value);
      this.snackBar.open('Enrollment Successful!', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });
      // Reset form but keep date
      const currentDate = this.enrollForm.get('enrollmentDate')?.value;
      this.enrollForm.reset({ enrollmentDate: currentDate });
    }
  }
}
