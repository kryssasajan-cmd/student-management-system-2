export interface Student {
  id: number;
  name: string;
  email: string;
  department: string;
  enrolledCourses: number[]; // Array of course IDs
}
