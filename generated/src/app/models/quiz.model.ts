export interface Question {
    text: string;
    options: string[];
    correctAnswer: number;
}

export interface Quiz {
  id: number;
  courseId: number;
  title: string;
  dueDate: string;
  completed: boolean;
  questions: Question[];
}
