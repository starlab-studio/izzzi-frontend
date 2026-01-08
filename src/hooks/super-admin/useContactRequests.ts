import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ContactService } from "@/services/contact.service";
import type { ContactRequestStatus, UpdateContactRequestInput } from "@/types/contact";
import toast from "react-hot-toast";

export const useContactRequests = (params?: {
  status?: ContactRequestStatus;
  limit?: number;
  offset?: number;
}) => {
  return useQuery({
    queryKey: ["super-admin", "contact-requests", params],
    queryFn: () => ContactService.getContactRequests(params),
  });
};

export const useUpdateContactRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateContactRequestInput }) =>
      ContactService.updateContactRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["super-admin", "contact-requests"] });
      toast.success("Demande mise à jour avec succès");
    },
    onError: () => {
      toast.error("Erreur lors de la mise à jour");
    },
  });
};

export const useDeleteContactRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ContactService.deleteContactRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["super-admin", "contact-requests"] });
      toast.success("Demande supprimée avec succès");
    },
    onError: () => {
      toast.error("Erreur lors de la suppression");
    },
  });
};

