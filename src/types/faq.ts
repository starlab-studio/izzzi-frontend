export type FAQAnswer = 
  | string
  | {
      paragraph: string;
      list: string[];
    };

export interface FAQItem {
  readonly id: string;
  readonly question: string;
  readonly answer: FAQAnswer;
}

export interface FAQCategory {
  readonly id: string;
  readonly label: string;
  readonly items: readonly FAQItem[];
}

export interface TabConfig {
  id: string;
  label: string;
}

export interface APIFAQItem {
  id: number;
  question: string;
  answerParagraph: string;
  answerList: string | null;
  views: number;
  isFeatured: boolean;
  orderIndex: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  faqCategoryId: number;
}

export interface APIFAQCategory {
  id: number;
  labelCategory: string;
  orderIndex: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  faqTabId: number;
  items: APIFAQItem[];
}

export interface APIResponse {
  success: boolean;
  data: APIFAQCategory[];
}