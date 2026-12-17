export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  topics: string[];
}

/** Formato compacto del banco: a = correcta, w = incorrectas */
export interface RawQuestion {
  q: string;
  a: string;
  w: string[];
  explanation?: string;
}

export interface Question {
  text: string;
  correctAnswer: string;
  answers: string[];
  explanation: string;
}

export interface UserAnswer {
  question: Question;
  selected: string;
}