export interface Tag {
  id: string;
  user_id: string;
  name: string;
  color?: string;
}

export type AiModel = 'chatgpt' | 'claude' | 'gemini' | 'midjourney' | 'dalle' | 'runway' | 'general';

export interface Prompt {
  id: string;
  user_id: string;
  title: string;
  body: string;
  description?: string;
  ai_model?: AiModel;
  is_public: boolean;
  copy_count: number;
  tags: Tag[];
  created_at: string;
  updated_at: string;
}

export interface PromptFormData {
  title: string;
  body: string;
  description?: string;
  ai_model?: AiModel;
  is_public?: boolean;
  tag_names?: string[];
}

export const AI_MODEL_LABELS: Record<AiModel, string> = {
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  gemini: 'Gemini',
  midjourney: 'Midjourney',
  dalle: 'DALL-E',
  runway: 'Runway',
  general: 'General',
};

export const AI_MODEL_COLORS: Record<AiModel, string> = {
  chatgpt: '#10A37F',
  claude: '#CC785C',
  gemini: '#4285F4',
  midjourney: '#8B5CF6',
  dalle: '#412991',
  runway: '#6B6680',
  general: '#6B6680',
};
