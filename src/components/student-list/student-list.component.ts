import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit, OnDestroy {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';
  filterStatus: 'All' | 'Active' | 'Inactive' = 'All';
  sortColumn: keyof Student = 'firstName';
  sortDirection: 'asc' | 'desc' = 'asc';
  private subscription?: Subscription;

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subscription = this.studentService.students$.subscribe(students => {
      this.students = students;
      this.applyFilters();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  applyFilters(): void {
    let result = [...this.students];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(student =>
        student.firstName.toLowerCase().includes(term) ||
        student.lastName.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.course.toLowerCase().includes(term)
      );
    }

    if (this.filterStatus !== 'All') {
      result = result.filter(student => student.status === this.filterStatus);
    }

    this.sortStudents(result);
    this.filteredStudents = result;
  }

  sortStudents(students: Student[]): void {
    students.sort((a, b) => {
      const aValue = a[this.sortColumn];
      const bValue = b[this.sortColumn];

      let comparison = 0;
      if (aValue > bValue) {
        comparison = 1;
      } else if (aValue < bValue) {
        comparison = -1;
      }

      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  onSort(column: keyof Student): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.applyFilters();
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  viewStudent(id: string): void {
    this.router.navigate(['/view-student', id]);
  }

  editStudent(id: string): void {
    this.router.navigate(['/edit-student', id]);
  }

  deleteStudent(student: Student): void {
    if (confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
      this.studentService.deleteStudent(student.id);
    }
  }

  getSortIcon(column: keyof Student): string {
    if (this.sortColumn !== column) return '⇅';
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }
}
