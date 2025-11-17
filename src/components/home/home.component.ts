import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  totalStudents = 0;
  activeStudents = 0;
  inactiveStudents = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    const students = this.studentService.getAllStudents();
    this.totalStudents = students.length;
    this.activeStudents = students.filter(s => s.status === 'Active').length;
    this.inactiveStudents = students.filter(s => s.status === 'Inactive').length;
  }
}
