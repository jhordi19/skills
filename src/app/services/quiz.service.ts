import { computed, Injectable, signal } from '@angular/core';
import { QUESTION_BANK } from '../data/questions';
import { Category, Question, UserAnswer } from '../models/quiz.models';

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly questions = signal<Question[]>([]);
  readonly currentIndex = signal(0);
  readonly score = signal(0);
  readonly history = signal<UserAnswer[]>([]);
  readonly category = signal<Category | null>(null);

  readonly total = computed(() => this.questions().length);
  readonly currentQuestion = computed(
    () => this.questions()[this.currentIndex()] ?? null
  );

  start(category: Category, amount: number): boolean {
    this.reset();

    const bank = QUESTION_BANK[category.id] ?? [];
    if (bank.length === 0) return false;

    const questions: Question[] = this.shuffle(bank)
      .slice(0, amount)
      .map((q) => ({
        text: q.q,
        correctAnswer: q.a,
        answers: this.shuffle([q.a, ...q.w]),
        explanation: q.explanation ?? `La respuesta correcta es ${q.a}.`,
      }));

    this.category.set(category);
    this.questions.set(questions);
    return true;
  }

  submitAnswer(selected: string): void {
    const question = this.currentQuestion();
    if (!question) return;

    if (selected === question.correctAnswer) {
      this.score.update((s) => s + 1);
    }
    this.history.update((h) => [...h, { question, selected }]);
  }

  next(): void {
    this.currentIndex.update((i) => i + 1);
  }

  reset(): void {
    this.questions.set([]);
    this.currentIndex.set(0);
    this.score.set(0);
    this.history.set([]);
    this.category.set(null);
  }

  private shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}