export interface QuizGenerationRequest {
  topic: string;
  count: number;
  difficulty: "easy" | "medium" | "hard";
}

export interface GeneratedQuestion {
  question_text: string;
  options: [string, string, string, string];
  correct_index: number;
}

export interface QuizGenerationResponse {
  questions: GeneratedQuestion[];
}

export interface DeckFormData {
  title: string;
  description: string;
  category: string;
  is_public: boolean;
}

export interface QuestionFormData {
  question_text: string;
  options: [string, string, string, string];
  correct_index: number;
  difficulty: "easy" | "medium" | "hard";
  time_limit: number;
}
