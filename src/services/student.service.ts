import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly STORAGE_KEY = 'students_data';
  private studentsSubject: BehaviorSubject<Student[]>;
  public students$: Observable<Student[]>;

  constructor() {
    const initialStudents = this.loadFromStorage();
    this.studentsSubject = new BehaviorSubject<Student[]>(initialStudents);
    this.students$ = this.studentsSubject.asObservable();
  }

  private loadFromStorage(): Student[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return this.getDefaultStudents();
  }

  private saveToStorage(students: Student[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(students));
  }

  private getDefaultStudents(): Student[] {
    return [
      {
        id: this.generateId(),
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        age: 20,
        course: 'Computer Science',
        enrollmentDate: '2024-01-15',
        phoneNumber: '+1234567890',
        address: '123 Main St, City, State',
        status: 'Active'
      },
      {
        id: this.generateId(),
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        age: 22,
        course: 'Business Administration',
        enrollmentDate: '2023-09-01',
        phoneNumber: '+1234567891',
        address: '456 Oak Ave, City, State',
        status: 'Active'
      },
      {
        id: this.generateId(),
        firstName: 'Michael',
        lastName: 'Johnson',
        email: 'michael.j@example.com',
        age: 21,
        course: 'Engineering',
        enrollmentDate: '2024-02-20',
        phoneNumber: '+1234567892',
        address: '789 Pine Rd, City, State',
        status: 'Inactive'
      }
    ];
  }

  getAllStudents(): Student[] {
    return this.studentsSubject.value;
  }

  getStudentById(id: string): Student | undefined {
    return this.studentsSubject.value.find(student => student.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...student,
      id: this.generateId()
    };
    const students = [...this.studentsSubject.value, newStudent];
    this.studentsSubject.next(students);
    this.saveToStorage(students);
  }

  updateStudent(id: string, updatedStudent: Omit<Student, 'id'>): void {
    const students = this.studentsSubject.value.map(student =>
      student.id === id ? { ...updatedStudent, id } : student
    );
    this.studentsSubject.next(students);
    this.saveToStorage(students);
  }

  deleteStudent(id: string): void {
    const students = this.studentsSubject.value.filter(student => student.id !== id);
    this.studentsSubject.next(students);
    this.saveToStorage(students);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }
}
