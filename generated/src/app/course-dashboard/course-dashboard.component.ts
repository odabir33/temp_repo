import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Course, Assignment } from '../models/course.model';
import { Quiz } from '../models/quiz.model';
import { CourseService } from '../services/course.service';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-course-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-dashboard.component.html',
  styleUrls: ['./course-dashboard.component.scss']
})
export class CourseDashboardComponent implements OnInit {

  course$: Observable<Course | undefined> | undefined;
  assignments$: Observable<Assignment[]> | undefined;
  quizzes$: Observable<Quiz[]> | undefined;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService
  ) { }

  ngOnInit(): void {
    this.course$ = this.route.paramMap.pipe(
      switchMap(params => {
        const courseId = Number(params.get('id'));
        this.assignments$ = this.courseService.getAssignmentsForCourse(courseId);
        this.quizzes$ = this.courseService.getQuizzesForCourse(courseId);
        return this.courseService.getCourse(courseId);
      })
    );
  }

  markAssignmentComplete(assignment: Assignment) {
    assignment.completed = true;
    this.courseService.updateAssignment(assignment).subscribe();
  }

  submitAssignment(assignment: Assignment) {
    assignment.submitted = true;
    assignment.completed = true;
    this.courseService.updateAssignment(assignment).subscribe();
  }
}
