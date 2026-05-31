import { Routes } from '@angular/router';
import { CourseListComponent } from './course-list/course-list.component';
import { CourseDashboardComponent } from './course-dashboard/course-dashboard.component';
import { QuizComponent } from './quiz/quiz.component';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
  { path: 'courses', component: CourseListComponent },
  { path: 'course/:id', component: CourseDashboardComponent },
  { path: 'course/:id/quiz/:title', component: QuizComponent },
];
