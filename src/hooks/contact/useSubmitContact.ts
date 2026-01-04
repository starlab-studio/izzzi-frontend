import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ContactService } from "@/services/contact.service";
import type { CreateContactRequestInput } from "@/types/contact";
import toast from "react-hot-toast";

export const useSubmitContact = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CreateContactRequestInput) =>
      ContactService.submitContactRequest(data),
    onSuccess: () => {
      router.push("/contact/success");
    },
    onError: () => {
      toast.error("Erreur lors de l'envoi de votre demande");
    },
  });
};

