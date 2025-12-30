import { httpClientPublic } from '@/lib/axios/clients';
import ApiRoutes from '@/constants/routes';
import { APIResponse, APIFAQCategory, FAQCategory, FAQAnswer } from '@/types/faq';

export const FaqService = {
  async getFaqTab(tabId: string): Promise<APIFAQCategory[]> {
    try {
      const response = await httpClientPublic.get<APIResponse>(ApiRoutes.FAQ_TAB(tabId));
      if (response.data && response.data.success) {
        return response.data.data;
      }
      return [];
    } catch (error: any) {
      console.error('Error fetching FAQ tab:', error);
      throw error;
    }
  },

  async getFAQCategories(): Promise<FAQCategory[]> {
    try {
      const categories = await this.getFaqTab('1');

      return categories.map((category) => ({
        id: category.labelCategory === "Questions fréquentes" ? "general" : category.id.toString(),
        label: category.labelCategory,
        items: category.items.map((item) => {
          let answer: FAQAnswer = item.answerParagraph;
          if (item.answerList) {
            try {
              const parsedList = JSON.parse(item.answerList);
              if (Array.isArray(parsedList) && parsedList.length > 0) {
                answer = {
                  paragraph: item.answerParagraph,
                  list: parsedList,
                };
              }
            } catch (e) {
              console.error("Error parsing answerList", e);
            }
          }
          return {
            id: item.id.toString(),
            question: item.question,
            answer,
          };
        }),
      }));
    } catch (error) {
      console.error("Error fetching FAQ data:", error);
      return [];
    }
  },
};