"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, MoveUpLeft } from "lucide-react";

export default function DashboardContactSuccessPage() {
  const router = useRouter();

  const handleBack = () => {
    router.push("/dashboard/admin/subscription");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex items-center gap-[13px] mb-[24px]">
        <button
          onClick={handleBack}
          className="flex items-center gap-3 group w-fit"
        >
          <div className="w-[43px] h-[43px] bg-white rounded-full flex items-center justify-center group-hover:bg-gray-300 transition-colors">
            <MoveUpLeft className="w-4 h-4 text-content" />
          </div>
          <span className="font-content text-sm text-content underline decoration-1 underline-offset-2">
            Retour
          </span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center py-24">
        <div className="container mx-auto flex flex-col items-center gap-10 px-4">
          <div className="text-center space-y-6 max-w-2xl">
            <h1 className="font-title text-headline md:text-subtitle leading-tight text-content">
              Merci pour votre <br className="hidden md:block" />message
            </h1>
            <p className="font-content text-sm md:text-base text-muted-foreground">
              Nous vous recontactons sous 24h ouvrées pour{" "}
              <br className="hidden md:block" />
              échanger sur vos besoins et vous proposer une{" "}
              <br className="hidden md:block" />
              offre adaptée.
            </p>
            <div className="flex justify-center pt-4">
              <Button
                className="bg-secondary-dark hover:bg-secondary-dark/90 text-content font-content text-base w-[262px] h-[56px] gap-2 rounded-[8px]"
                onClick={handleBack}
              >
                Retour à l&rsquo;abonnement
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

