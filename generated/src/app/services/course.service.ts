import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Course, Assignment } from '../models/course.model';
import { Quiz } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private courses: Course[] = [
    { id: 1, name: 'Introduction to Angular', description: 'Learn the fundamentals of Angular', instructor: 'Dr. John Doe' },
    { id: 2, name: 'Advanced JavaScript', description: 'Deep dive into JavaScript concepts', instructor: 'Dr. Jane Smith' },
    { id: 3, name: 'Data Structures and Algorithms', description: 'Understand common data structures and algorithms', instructor: 'Dr. Emily Johnson' },
  ];

  private assignments: Assignment[] = [
    { id: 1, courseId: 1, title: 'Angular Components', dueDate: '2024-08-15', completed: false, submitted: false },
    { id: 2, courseId: 1, title: 'Angular Services', dueDate: '2024-08-22', completed: false, submitted: false },
    { id: 3, courseId: 2, title: 'JavaScript Promises', dueDate: '2024-08-18', completed: true, submitted: true },
    { id: 4, courseId: 3, title: 'Linked Lists', dueDate: '2024-08-25', completed: false, submitted: false },
  ];

  private quizzes: Quiz[] = [
    {
      id: 1,
      courseId: 1,
      title: "Algebra Basics",
      dueDate: "2024-08-20",
      completed: false,
      questions: [
        {
          text: "What is the value of x in the equation 2x + 5 = 15?",
          options: ["3", "5", "7", "10"],
          correctAnswer: 1
        },
        {
          text: "Simplify the expression 3(x + 4) - 2x.",
          options: ["x + 12", "x - 12", "5x + 12", "x + 4"],
          correctAnswer: 0
        },
        {
          text: "What is the slope of the line y = 2x + 3?",
          options: ["1", "2", "3", "5"],
          correctAnswer: 1
        },
        {
          text: "Solve for x: x^2 - 9 = 0",
          options: ["3", "9", "±3", "±9"],
          correctAnswer: 2
        },
        {
          text: "What is the y-intercept of the line y = -3x - 4?",
          options: ["-3", "-4", "3", "4"],
          correctAnswer: 1
        }
      ]
    },
    {
      id: 2,
      courseId: 2,
      title: "Introduction to Programming",
      dueDate: "2024-08-21",
      completed: true,
      questions: [
        {
          text: "What does HTML stand for?",
          options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
          correctAnswer: 0
        },
        {
          text: "Which of the following is a programming language?",
          options: ["HTML", "CSS", "JavaScript", "JSON"],
          correctAnswer: 2
        },
        {
          text: "What is the result of 10 + '5' in JavaScript?",
          options: ["15", "105", "Error", "NaN"],
          correctAnswer: 1
        },
        {
          text: "Which symbol is used for single-line comments in JavaScript?",
          options: ["//", "/* */", "<!-- -->", "#"],
          correctAnswer: 0
        },
        {
          text: "What is the correct way to declare a variable in JavaScript?",
          options: ["var myVar;", "variable myVar;", "v myVar;", "string myVar;"],
          correctAnswer: 0
        }
      ]
    }
  ];

  constructor() { }

  getCourses(): Observable<Course[]> {
    return of(this.courses);
  }

  getCourse(id: number): Observable<Course | undefined> {
    return of(this.courses.find(course => course.id === id));
  }

  getAssignmentsForCourse(courseId: number): Observable<Assignment[]> {
    return of(this.assignments.filter(assignment => assignment.courseId === courseId));
  }

  getQuizzesForCourse(courseId: number): Observable<Quiz[]> {
    return of(this.quizzes.filter(quiz => quiz.courseId === courseId));
  }

  getQuiz(title: string): Observable<Quiz | undefined> {
    return of(this.quizzes.find(quiz => quiz.title === title));
  }

  updateAssignment(assignment: Assignment): Observable<Assignment> {
    const index = this.assignments.findIndex(a => a.id === assignment.id);
    if (index !== -1) {
      this.assignments[index] = assignment;
    }
    return of(assignment);
  }

  updateQuiz(quiz: Quiz): Observable<Quiz> {
    const index = this.quizzes.findIndex(q => q.id === quiz.id);
    if (index !== -1) {
      this.quizzes[index] = quiz;
    }
    return of(quiz);
  }
}
