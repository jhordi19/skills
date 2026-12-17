import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { QuizService } from '../services/quiz.service';

export const quizGuard: CanActivateFn = () => {
  const quiz = inject(QuizService);
  const router = inject(Router);
  return quiz.total() > 0 ? true : router.createUrlTree(['/']);
};