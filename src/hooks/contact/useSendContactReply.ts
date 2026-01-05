import { useMutation } from "@tanstack/react-query";
import { ContactService } from "@/services/contact.service";
import toast from "react-hot-toast";

interface SendContactReplyInput {
  contactRequestId: string;
  subject: string;
  message: string;
}

export const useSendContactReply = () => {
  return useMutation({
    mutationFn: ({ contactRequestId, subject, message }: SendContactReplyInput) =>
      ContactService.sendReply(contactRequestId, subject, message),
    onSuccess: () => {
      toast.success("Email de réponse envoyé avec succès");
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Erreur lors de l'envoi de l'email";
      toast.error(message);
    },
  });
};

