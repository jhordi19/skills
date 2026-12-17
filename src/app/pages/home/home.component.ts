import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CATEGORIES } from '../../data/categories';
import { QUESTION_BANK } from '../../data/questions';
import { Category } from '../../models/quiz.models';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <nav class="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center px-4 py-5 sm:px-6">
        <span class="text-3xl font-extrabold tracking-tight text-white">
          Skills<span class="text-cyan-300">.</span>
        </span>
      </div>
    </nav>

    <main class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header class="animate-fade-up mb-12 max-w-3xl">
        <h1
          class="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Una buena pregunta abre
          <span
            class="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent"
          >
            nuevas ideas.
          </span>
        </h1>
        <p class="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
          Elige un tema y responde {{ questionsPerRound }} preguntas para descubrir cuánto sabes.
        </p>
      </header>

      <section aria-label="Temas">
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (cat of categories; track cat.id; let i = $index) {
            <button
              type="button"
              (click)="play(cat)"
              class="animate-fade-up group overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/90 text-left transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:bg-slate-800 hover:shadow-xl hover:shadow-cyan-950/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              [style.animation-delay.ms]="i * 50"
            >
              <div class="relative h-40 overflow-hidden bg-slate-800 sm:h-44">
                <img
                  [src]="cat.image"
                  [alt]="'Ilustración de ' + cat.name"
                  loading="lazy"
                  class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"
                ></div>
              </div>

              <div class="p-5">
                <div class="flex items-center justify-between gap-3">
                  <h2 class="text-xl font-bold text-white">{{ cat.name }}</h2>
                  <span
                    class="text-sm font-bold text-cyan-300 opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    Jugar →
                  </span>
                </div>
                <p class="mt-2 text-sm leading-relaxed text-slate-200">{{ cat.description }}</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  @for (topic of cat.topics; track topic) {
                    <span
                      class="rounded-full border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {{ topic }}
                    </span>
                  }
                </div>
              </div>
            </button>
          }
        </div>
      </section>
    </main>

    <footer class="border-t border-slate-800 bg-slate-950/70">
      <div
        class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <p class="text-xl font-extrabold tracking-tight text-white">
          Skills<span class="text-cyan-300">.</span>
        </p>
        <p class="text-xs text-slate-400">
          Hecho para aprender jugando · © {{ currentYear }} Skills
        </p>
      </div>
    </footer>
  `,
})
export class HomeComponent {
  private quiz = inject(QuizService);
  private router = inject(Router);

  categories = CATEGORIES;
  readonly questionsPerRound = 10;
  currentYear = new Date().getFullYear();

  count(cat: Category): number {
    return QUESTION_BANK[cat.id]?.length ?? 0;
  }

  play(category: Category): void {
    if (this.quiz.start(category, this.questionsPerRound)) {
      this.router.navigate(['/quiz']);
    }
  }
}