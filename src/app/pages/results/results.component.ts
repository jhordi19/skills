import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-results',
  standalone: true,
  template: `
    <main class="mx-auto max-w-2xl px-4 py-10">
      <section
        class="animate-fade-up rounded-3xl border border-slate-700/70 bg-slate-900/70 p-8 text-center backdrop-blur"
      >
        <p class="text-5xl">{{ emoji() }}</p>
        <h1 class="mt-3 text-3xl font-extrabold">{{ message() }}</h1>
        <p class="mt-1 text-slate-400">
          Categoria: {{ quiz.category()?.name }}
        </p>

        <div class="relative mx-auto my-8 h-44 w-44">
          <svg viewBox="0 0 120 120" class="h-full w-full -rotate-90">
            <defs>
              <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#818cf8" />
                <stop offset="100%" stop-color="#e879f9" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="54" fill="none" stroke="#1e293b" stroke-width="10" />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="url(#ring)"
              stroke-width="10"
              stroke-linecap="round"
              [attr.stroke-dasharray]="circumference"
              [attr.stroke-dashoffset]="offset()"
              class="transition-all duration-1000 ease-out"
            />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-4xl font-extrabold">{{ quiz.score() }}/{{ quiz.total() }}</span>
            <span class="text-sm text-slate-400">{{ percentage() }}% aciertos</span>
          </div>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            (click)="retry()"
            class="flex-1 rounded-2xl border border-slate-600 px-6 py-3 font-semibold transition hover:bg-slate-800"
          >
            Repetir categoría
          </button>
          <button
            type="button"
            (click)="playAgain()"
            class="flex-1 rounded-2xl border border-slate-600 px-6 py-3 font-semibold transition hover:bg-slate-800"
          >
            Cambiar categoría
          </button>
        </div>
      </section>

      <h2 class="mb-4 mt-12 text-xl font-bold">Repaso de respuestas</h2>
      <ul class="flex flex-col gap-3">
        @for (item of quiz.history(); track $index) {
          <li
            class="rounded-2xl border p-4"
            [class]="
              item.selected === item.question.correctAnswer
                ? 'border-green-600/40 bg-green-600/10'
                : 'border-red-600/40 bg-red-600/10'
            "
          >
            <p class="font-medium">
              {{ item.selected === item.question.correctAnswer ? '✅' : '❌' }}
              {{ $index + 1 }}. {{ item.question.text }}
            </p>
            <p class="mt-2 text-sm text-slate-300">
              Tu respuesta: <span class="font-semibold">{{ item.selected }}</span>
            </p>
            @if (item.selected !== item.question.correctAnswer) {
              <p class="text-sm text-green-300">
                Correcta: <span class="font-semibold">{{ item.question.correctAnswer }}</span>
              </p>
            }
          </li>
        }
      </ul>
    </main>
  `,
})
export class ResultsComponent {
  quiz = inject(QuizService);
  private router = inject(Router);

  circumference = 2 * Math.PI * 54;
  private ready = signal(false);

  constructor() {
    setTimeout(() => this.ready.set(true), 150);
  }

  percentage = computed(() =>
    Math.round((this.quiz.score() / this.quiz.total()) * 100)
  );

  offset = computed(() =>
    this.ready()
      ? this.circumference * (1 - this.percentage() / 100)
      : this.circumference
  );

  emoji = computed(() => {
    const p = this.percentage();
    if (p === 100) return '🏆';
    if (p >= 70) return '🎉';
    if (p >= 40) return '👍';
    return '📚';
  });

  message = computed(() => {
    const p = this.percentage();
    if (p === 100) return '¡Perfecto!';
    if (p >= 70) return '¡Muy bien!';
    if (p >= 40) return 'Nada mal';
    return 'Sigue practicando';
  });

  retry() {
    const category = this.quiz.category();
    if (!category) return;
    const amount = this.quiz.total();
    if (this.quiz.start(category, amount)) {
      this.router.navigate(['/quiz']);
    }
  }

  playAgain() {
    this.quiz.reset();
    this.router.navigate(['/']);
  }
}