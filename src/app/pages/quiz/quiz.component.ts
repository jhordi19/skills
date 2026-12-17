import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  template: `
    @if (question(); as current) {
      <button
        type="button"
        (click)="goHome()"
        aria-label="Volver a elegir una categoría"
        title="Volver a categorías"
        class="fixed left-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-slate-900/90 text-slate-100 shadow-lg transition hover:border-cyan-300 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          class="h-5 w-5"
        >
          <path
            d="M15 18 9 12l6-6M9 12h11"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
          />
        </svg>
      </button>
      <main class="mx-auto max-w-2xl px-4 pb-10 pt-20">
        <div class="mb-6 flex items-end justify-between border-b border-slate-700 pb-4">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Categoría
            </p>
            <h1 class="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {{ quiz.category()?.name }}
            </h1>
          </div>
          <div class="text-right">
            <p class="text-xs font-semibold text-slate-400">Acertadas</p>
            <p class="text-2xl font-extrabold text-indigo-200">{{ quiz.score() }}</p>
          </div>
        </div>

        <div class="mb-2 flex items-end justify-between">
          <span class="text-sm font-semibold text-white">
            Pregunta {{ quiz.currentIndex() + 1 }}
            <span class="text-slate-400">de {{ quiz.total() }}</span>
          </span>
          <span class="text-xs font-medium text-slate-400">
            {{ answeredCount() }} respondidas
          </span>
        </div>

        <div class="mb-8 flex gap-1.5">
          @for (s of segments(); track $index) {
            <div
              class="h-2.5 flex-1 rounded-full transition-all duration-500"
              [class]="segmentClass(s)"
            ></div>
          }
        </div>

        @for (q of [current]; track q.text) {
          <section class="animate-fade-up">
            <h2 class="mb-6 text-2xl font-bold leading-snug text-white sm:text-3xl">
              {{ q.text }}
            </h2>

            <div class="flex flex-col gap-3">
              @for (answer of q.answers; track answer; let i = $index) {
                <button
                  type="button"
                  (click)="select(answer)"
                  [disabled]="selected() !== null"
                  [class]="answerClass(answer)"
                >
                  <span [class]="badgeClass(answer)">{{ letters[i] }}</span>
                  <span class="min-w-0 flex-1 break-words">{{ answer }}</span>
                </button>
              }
            </div>

            @if (selected() !== null) {
              <div
                class="mt-5 rounded-2xl border p-4"
                [class]="
                  isCorrect()
                    ? 'border-emerald-400/50 bg-emerald-400/10'
                    : 'border-amber-300/50 bg-amber-300/10'
                "
                role="status"
                aria-live="polite"
              >
                <p
                  class="font-bold"
                  [class]="isCorrect() ? 'text-emerald-200' : 'text-amber-100'"
                >
                  {{ isCorrect() ? '¡Correcto!' : 'Sigue aprendiendo' }}
                </p>
                <p class="mt-1 text-sm leading-relaxed text-slate-100">
                  {{ q.explanation }}
                </p>
              </div>
            }
          </section>
        }

        <div class="mt-5 min-h-14">
          @if (selected() !== null) {
            <button
              type="button"
              (click)="next()"
              class="animate-fade-up w-full rounded-2xl bg-indigo-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
            >
              {{ isLast() ? 'Ver resultados' : 'Siguiente →' }}
            </button>
          }
        </div>
      </main>
    }
  `,
})
export class QuizComponent {
  quiz = inject(QuizService);
  private router = inject(Router);

  letters = ['A', 'B', 'C', 'D'];
  question = this.quiz.currentQuestion;
  selected = signal<string | null>(null);

  isLast = computed(() => this.quiz.currentIndex() === this.quiz.total() - 1);
  isCorrect = computed(() => this.selected() === this.question()?.correctAnswer);
  answeredCount = computed(() => this.quiz.history().length);

  goHome(): void {
    this.router.navigate(['/']);
  }

  segments = computed<('ok' | 'bad' | 'current' | 'pending')[]>(() => {
    const history = this.quiz.history();
    const current = this.quiz.currentIndex();
    return Array.from({ length: this.quiz.total() }, (_, i) => {
      const h = history[i];
      if (h) return h.selected === h.question.correctAnswer ? 'ok' : 'bad';
      return i === current ? 'current' : 'pending';
    });
  });

  segmentClass(state: string): string {
    switch (state) {
      case 'ok':
        return 'bg-green-500';
      case 'bad':
        return 'bg-red-500';
      case 'current':
        return 'bg-indigo-400 animate-pulse';
      default:
        return 'bg-slate-700';
    }
  }

  select(answer: string) {
    if (this.selected() !== null) return;
    this.selected.set(answer);
    this.quiz.submitAnswer(answer);
  }

  next() {
    this.selected.set(null);
    if (this.isLast()) {
      this.router.navigate(['/results']);
    } else {
      this.quiz.next();
    }
  }

  answerClass(answer: string): string {
    const base =
      'flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-4 text-left font-medium text-white transition duration-200 disabled:cursor-default ';
    const selected = this.selected();
    const correct = this.question()?.correctAnswer;

    if (selected === null) {
      return (
        base +
        'border-slate-600 bg-slate-800/80 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-slate-800'
      );
    }
    if (answer === correct) return base + 'border-green-500 bg-green-500/20';
    if (answer === selected) return base + 'border-red-500 bg-red-500/20';
    return base + 'border-slate-700 bg-slate-800/40 opacity-50';
  }

  badgeClass(answer: string): string {
    const base =
      'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ';
    const selected = this.selected();
    const correct = this.question()?.correctAnswer;

    if (selected === null) return base + 'bg-slate-700 text-slate-100';
    if (answer === correct) return base + 'bg-green-500 text-white';
    if (answer === selected) return base + 'bg-red-500 text-white';
    return base + 'bg-slate-700 text-slate-400';
  }
}