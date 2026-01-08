"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { SubscriptionAlertBanner } from "@/components/subscription";
import { useCurrentSubscription } from "@/hooks/subscription/useCurrentSubscription";

export function ClassesEmptyPage() {
  const router = useRouter();
  const { data: currentSubscription } = useCurrentSubscription();

  const hasActiveSubscription = !!(currentSubscription && currentSubscription.status !== "cancelled");

  return (
    <main className="bg-white min-h-screen flex items-center justify-center border border-input-default rounded relative">
      <div className="absolute top-4 right-4">
        <SubscriptionAlertBanner currentClassesCount={0} />
      </div>
      <div className="container mx-auto flex justify-center items-center py-10">
        <div className="w-full flex flex-col justify-center items-center gap-10">
          <section className="py-0 w-full">
            <div className="mx-auto px-4 text-center">
              <div className="flex md:flex-row flex-col md:justify-end md:items-start md:gap-2 gap-1 mb-4 ml-auto mr-auto max-w-fit md:translate-x-32">
                <span className="transform md:-rotate-12 font-fantasy text-headline text-content md:-mt-6 order-1 md:order-2">
                  Vous allez voir,<br />
                  c&apos;est izzzi!
                </span>
              </div>
              <h1 className="font-title text-subtitle leading-tight text-content">
                Pour commencer,<br />
                créez une classe
              </h1>
            </div>
          </section>

          <section className="py-0 w-full">
            <div className="w-full max-w-[400px] mx-auto px-4">
              <Button
                onClick={() => router.push("/classes/create-class")}
                disabled={!hasActiveSubscription}
                className="w-full h-14 py-5 rounded-lg text-base bg-secondary-dark text-black hover:brightness-90 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Je crée une classe
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
