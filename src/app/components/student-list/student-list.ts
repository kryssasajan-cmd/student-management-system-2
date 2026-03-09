import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FilterPipe } from '../../pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatFormFieldModule, MatInputModule, FilterPipe, FormsModule, MatButtonModule, RouterLink, MatIconModule],
  templateUrl: './student-list.html',
  styles: `
    .list-header { 
      display: flex; 
      justify-content: space-between; 
      align-items: center;
      margin-bottom: 25px;
    }
    .filter-container { margin-bottom: 30px; }
    .search-field { width: 100%; max-width: 500px; }
    table { width: 100%; background: transparent; }
    .mat-column-id { font-weight: 600; color: var(--text-muted); }
  `,
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  searchText: string = '';
  displayedColumns: string[] = ['id', 'name', 'email', 'department'];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
    });
  }
}
