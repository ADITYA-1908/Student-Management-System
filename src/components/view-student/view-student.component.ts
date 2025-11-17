import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-view-student',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-student.component.html',
  styleUrls: ['./view-student.component.css']
})
export class ViewStudentComponent implements OnInit {
  student?: Student;
  studentId!: string;

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.studentId = this.route.snapshot.params['id'];
    this.loadStudent();
  }

  loadStudent(): void {
    this.student = this.studentService.getStudentById(this.studentId);
    if (!this.student) {
      this.router.navigate(['/students']);
    }
  }

  editStudent(): void {
    this.router.navigate(['/edit-student', this.studentId]);
  }

  deleteStudent(): void {
    if (this.student && confirm(`Are you sure you want to delete ${this.student.firstName} ${this.student.lastName}?`)) {
      this.studentService.deleteStudent(this.studentId);
      this.router.navigate(['/students']);
    }
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }
}
