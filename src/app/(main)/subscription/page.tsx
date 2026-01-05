"use client";
import React, { useState } from "react";
import Image from "next/image";
import PricingCard from "@/components/subscription/PricingCard";
import PricingSlider from "@/components/subscription/PricingSlider";
import PricingSwitch from "@/components/subscription/PricingSwitch";
import PricingComparison from "@/components/subscription/PricingComparison";
import ContactSection from "@/components/subscription/ContactSection";
import HashtagSection from "@/components/layouts/hashtag";
import { usePricingPlans } from "@/hooks/subscription";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui";

const SubscriptionPage = () => {
  const [billingPeriod, setBillingPeriod] = useState<"annual" | "monthly">(
    "annual"
  );
  const [numberOfClasses, setNumberOfClasses] = useState(7);
  const { data: plans = [], isLoading: loading, error } = usePricingPlans();
  const router = useRouter();
  const handleIzzziCta = () => {
    router.push("/auth/authenticate?tab=signup");
  };

  const handleSuperIzzziCta = () => {
    if (numberOfClasses >= 20) {
      handleContactClick();
    } else {
      router.push("/auth/authenticate?tab=signup");
    }
  };

  const handleDetailsClick = (planId: string) => {
    // TODO: Ouvrir un modal ou naviguer vers les détails du plan
    console.log("Voir les détails du plan:", planId);
  };

  const handleContactClick = () => {
     router.push("/contact");
  };

  const izzziPlan = plans.find((plan) => plan.name === "izzzi");
  const superIzzziPlan = plans.find((plan) => plan.name === "super-izzzi");

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Spinner message="Chargement des plans de tarification..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="font-content text-base text-red-500">
          Erreur lors du chargement des plans de tarification
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="relative bg-background pt-16 md:pt-24 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 md:px-4 mt-16">
          <div className="flex flex-col items-start md:items-center gap-[30px] md:gap-8 relative">
            <div className="relative">
              <h1 className="font-title text-lg md:text-subtitle text-content text-left md:text-center">
                Deux plans. Zéro friction.
              </h1>
              <div className="absolute top-0 right-0 translate-x-full -translate-y-1/3 md:top-6 md:-right-24 rotate-[13deg]">
                <Image
                  src="/images/arrowPlan.svg"
                  alt=""
                  width={70}
                  height={72}
                  className="w-[69px] h-[72px] md:w-[70px] md:h-[72px]"
                />
              </div>
            </div>

            <p className="font-content text-base text-content text-left md:text-center md:max-w-[380px]">
              Commencez gratuitement et passez au niveau supérieur quand vous
              êtes prêts.
            </p>

            <PricingSwitch
              selected={billingPeriod}
              onChange={setBillingPeriod}
            />

            <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-start mt-[17px] md:mt-8 w-full md:justify-center">
              {izzziPlan && (
                <PricingCard
                  {...izzziPlan}
                  onCtaClick={handleIzzziCta}
                  onDetailsClick={() => handleDetailsClick(izzziPlan.id)}
                />
              )}

              {superIzzziPlan && (
                <PricingCard
                  {...superIzzziPlan}
                  estimateSection={
                    <div className="flex flex-col gap-8 md:gap-10">
                      <p className="font-content text-base font-bold text-content">
                        Estimez le prix de votre abonnement
                      </p>
                      <PricingSlider
                        onChange={setNumberOfClasses}
                        billingPeriod={billingPeriod}
                      />
                    </div>
                  }
                  ctaText={
                    numberOfClasses >= 20
                      ? "Nous contacter"
                      : superIzzziPlan.ctaText
                  }
                  onCtaClick={handleSuperIzzziCta}
                  onDetailsClick={() => handleDetailsClick(superIzzziPlan.id)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-4 py-[30px] md:py-24 bg-white">
        <PricingComparison
          onIzzziCtaClick={handleIzzziCta}
          onSuperIzzziCtaClick={handleSuperIzzziCta}
          billingPeriod={billingPeriod}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-4 pb-[30px] md:pb-24 bg-white">
        <ContactSection onContactClick={handleContactClick} />
      </div>

      <HashtagSection />
    </div>
  );
};

export default SubscriptionPage;
