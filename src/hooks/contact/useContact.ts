import { useMutation } from "@tanstack/react-query";
import { ContactService } from "@/services/contact.service";
import type { ContactFormData, CreateContactRequestInput } from "@/types/contact";

const mapContactFormDataToCreateContactRequestInput = (
  data: ContactFormData
): CreateContactRequestInput => ({
  firstName: data.firstName,
  lastName: data.lastName,
  email: data.email,
  phone: data.phone || undefined,
  organizationName: data.organization || undefined,
  numberOfClasses: data.approxClasses || undefined,
  message: data.message,
});

export const useContact = (options?: { onSuccess?: () => void }) => {
  return useMutation({
    mutationFn: (data: ContactFormData) =>
      ContactService.submitContactRequest(
        mapContactFormDataToCreateContactRequestInput(data)
      ),
    onSuccess: () => {
      if (options?.onSuccess) {
        options.onSuccess();
      }
    },
    onError: (error) => console.error("Error sending contact message: ", error),
  });
};
