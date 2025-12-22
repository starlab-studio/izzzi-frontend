import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ClassService } from "@/services/class.service";
import { ClassListResponse } from "@/types/class";

export const useArchivedClasses = () => {
  const query = useQuery<ClassListResponse>({
    queryKey: ["classes", "archived"],
    queryFn: () => ClassService.getArchivedClasses(),
  });

  useEffect(() => {
    if (query.error) {
      console.error("Error:", query.error);
    }
  }, [query.error]);

  return query;
};
