import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'data/db.json';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<{ students: Student[] }>(this.apiUrl).pipe(
      map(data => data.students)
    );
  }

  getStudentById(id: number): Observable<Student | undefined> {
    return this.getStudents().pipe(
      map(students => students.find(s => s.id === id))
    );
  }

  addStudent(student: Student): Observable<any> {
    // In a real app, this would be a POST request.
    // Since we are using static JSON, we just log it.
    console.log('Adding student (mock):', student);
    return new Observable(observer => {
      observer.next(student);
      observer.complete();
    });
  }
}
