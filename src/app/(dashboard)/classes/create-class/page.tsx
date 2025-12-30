"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import CreateClassForm from "@/components/forms/createClassForm";
import { CreateClassFormDataType } from "@/components/forms/schemas/createClassSchema";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { useCreateClass } from "@/hooks/classes/useCreateClass";
import { CreateClassRequest } from "@/types/class";
import { useCurrentOrganization } from "@/hooks/organization/useCurrentOrganization";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";

export default function CreateClassPage() {
  const router = useRouter();
  const { currentOrganizationId } = useCurrentOrganization();
  const { data: currentSubscription } = useCurrentSubscription();

  const { mutate: createClass, isPending } = useCreateClass({
    onSuccess: (response) => {
      if (response.success && response.data) {
        toast.success("Classe créée avec succès !");
        router.push(`/classes/subjects/${response.data.id}/new`);
      }
    },
  });

  const hasActiveSubscription = !!(currentSubscription && currentSubscription.status !== "cancelled");

  function onSubmit(data: CreateClassFormDataType) {
    if (!currentOrganizationId) {
      console.error("Aucune organisation sélectionnée");
      return;
    }

    const requestData: CreateClassRequest = {
      className: data.className,
      studentCount: data.studentCount,
      studentEmails: data.studentEmails,
      description: data.description,
    };
    createClass({ data: requestData, organizationId: currentOrganizationId });
  }

  return (
    <RoleGuard allowedRoles={["admin", "learning_manager"]}>
      <main className="bg-background pt-28 md:pt-32 pb-8 md:pb-12 relative">
        <div className="absolute top-4 right-4">
          <SubscriptionAlertBanner />
        </div>
        <div className="container mx-auto flex justify-center items-center py-10">
          <div className="w-full flex flex-col justify-center items-center gap-10">
            <section className="py-0 w-full">
              <div className="mx-auto px-4 text-center">
                <div className="flex md:flex-row flex-col md:justify-end md:items-start md:gap-2 gap-1 mb-4 ml-auto mr-auto max-w-fit md:translate-x-20">
                  <span className="transform md:-rotate-12 font-fantasy text-[22px] text-content/80 md:-mt-6 order-1 md:order-2">
                    C&apos;est partiii !
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white border border-input-normal flex items-center justify-center order-2 md:order-1 mx-auto md:mx-0">
                    <span className="text-sm font-medium text-content">
                      1/2
                    </span>
                  </div>
                </div>
                <h1 className="font-title text-2xl md:text-3xl lg:text-[32px] leading-tight text-content mb-6">
                  Informations
                  <br />
                  de la classe
                </h1>
              </div>
            </section>
            <section className="py-0 w-full">
              <div className="w-full max-w-[400px] mx-auto px-4">
                <div className="bg-white rounded-lg p-12 shadow-sm">
                    <CreateClassForm 
                      onSubmit={onSubmit} 
                      isLoading={isPending} 
                      disabled={!hasActiveSubscription}
                    />
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </RoleGuard>
  );
}
