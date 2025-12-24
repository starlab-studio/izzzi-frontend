import { useQuery } from "@tanstack/react-query";
import { FaqService } from "@/services/faq.service";

export const useFAQCategories = () => {
  return useQuery({
    queryKey: ["faq-categories"],
    queryFn: () => FaqService.getFAQCategories(),
  });
};