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