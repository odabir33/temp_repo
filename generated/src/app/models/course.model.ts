export interface Course {
  id: number;
  name: string;
  description: string;
  instructor: string;
}

export interface Assignment {
  id: number;
  courseId: number;
  title: string;
  dueDate: string;
  completed: boolean;
  submitted: boolean;
}
