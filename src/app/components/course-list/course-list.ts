import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { MatTableModule } from '@angular/material/table';
import { HighlightDirective } from '../../directives/highlight.directive';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, HighlightDirective, MatCardModule, MatIconModule],
  templateUrl: './course-list.html',
  styles: `
    .course-table { width: 100%; background: transparent; }
    .limited-seats { color: #f08c00; font-weight: 700; font-size: 11px; margin-left: 5px;}
    .course-header { display: flex; align-items: center; margin-bottom: 25px; }
  `
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  displayedColumns: string[] = ['name', 'instructor', 'duration', 'seats'];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe(data => {
      this.courses = data;
    });
  }

  isLimitedSeats(course: Course): boolean {
    return (course.capacity - course.enrolledCount) <= 5;
  }
}
