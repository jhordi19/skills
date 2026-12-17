import { Routes } from '@angular/router';
import { quizGuard } from './guards/quiz.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'quiz',
    canActivate: [quizGuard],
    loadComponent: () =>
      import('./pages/quiz/quiz.component').then((m) => m.QuizComponent),
  },
  {
    path: 'results',
    canActivate: [quizGuard],
    loadComponent: () =>
      import('./pages/results/results.component').then(
        (m) => m.ResultsComponent
      ),
  },
  { path: '**', redirectTo: '' },
];