import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Quiz, Question } from '../models/quiz.model';
import { CourseService } from '../services/course.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit {

  quiz: Quiz | undefined;
  currentQuestionIndex: number = 0;
  selectedAnswer: number | null = null;
  isAnswerSubmitted: boolean = false;
  score: number = 0;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const quizTitle = this.route.snapshot.paramMap.get('title');
    if (quizTitle) {
      this.courseService.getQuiz(quizTitle).subscribe(quiz => {
        this.quiz = quiz;
      });
    }
  }

  get currentQuestion(): Question | undefined {
    return this.quiz?.questions[this.currentQuestionIndex];
  }

  selectAnswer(answerIndex: number): void {
    if (!this.isAnswerSubmitted) {
      this.selectedAnswer = answerIndex;
    }
  }

  submitAnswer(): void {
    if (this.selectedAnswer !== null) {
      this.isAnswerSubmitted = true;
      if (this.selectedAnswer === this.currentQuestion?.correctAnswer) {
        this.score++;
      }
    }
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < (this.quiz?.questions.length || 0) - 1) {
      this.currentQuestionIndex++;
      this.resetQuestionState();
    } else {
      // Quiz finished
    }
  }

  resetQuestionState(): void {
    this.selectedAnswer = null;
    this.isAnswerSubmitted = false;
  }

  isQuizFinished(): boolean {
    return this.currentQuestionIndex === (this.quiz?.questions.length || 0) -1;
  }

  finishQuiz(): void {
    const courseId = this.route.snapshot.paramMap.get('id');
    if (this.quiz) {
        this.quiz.completed = true;
        this.courseService.updateQuiz(this.quiz).subscribe(() => {
            this.router.navigate(['/course', courseId]);
        });
    } else {
        this.router.navigate(['/course', courseId]);
    }
  }
}
