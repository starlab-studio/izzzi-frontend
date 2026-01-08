import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { SubjectService } from "@/services/subject.service";
import { FormType } from "@/types/class";

export const useFormTypes = () => {
  const query = useQuery<FormType[]>({
    queryKey: ["formTypes"],
    queryFn: () => SubjectService.getFormTypes(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
