"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { MoveUpRight, Check } from "lucide-react";
import { PricingFeature } from "@/types";



export interface PricingCardProps {
  title: string;
  badge: string;
  price?: string;
  priceSubtext?: string;
  ctaText: string;
  ctaVariant?: "primary" | "secondary";
  features: PricingFeature[];
  additionalSection?: {
    title: string;
    features: PricingFeature[];
  };
  detailsButtonText: string;
  variant?: "default" | "premium";
  onCtaClick?: () => void;
  onDetailsClick?: () => void;
  estimateSection?: React.ReactNode;
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  badge,
  price,
  priceSubtext,
  ctaText,
  ctaVariant = "primary",
  features,
  additionalSection,
  detailsButtonText,
  variant = "default",
  onCtaClick,
  onDetailsClick,
  estimateSection,
}) => {
  const isPremium = variant === "premium";

  return (
    <div
      className={`${
        isPremium ? "bg-primary-light border-background-muted" : "bg-background-muted border-input-normal"
      } border rounded-lg px-[73px] py-[60px] flex flex-col gap-[60px] w-full max-w-[521px]`}
    >
      {/* Header Section */}
      <div className="flex flex-col gap-10 w-full">
        <div className="flex flex-col gap-8 w-full">
          {/* Badge */}
          <div className={`${isPremium ? "bg-secondary-dark" : "bg-white border border-input-normal"} rounded-[30px] px-10 py-5 inline-flex self-start`}>
            <p className="font-title text-sm text-content">{badge}</p>
          </div>

          {/* Estimate Section or Price */}
          {estimateSection ? (
            estimateSection
          ) : (
            <div className="flex flex-col gap-8">
              <div className="flex items-end gap-2">
                <h2 className="font-title text-[58px] leading-[1.25] text-content">{price}</h2>
                <p className="font-content text-xs font-bold text-content">{priceSubtext}</p>
              </div>
            </div>
          )}

          {/* CTA Button */}
          <Button
            className={`${
              isPremium
                ? "bg-secondary-dark hover:bg-secondary-dark/90 text-content"
                : "bg-secondary-dark hover:bg-secondary-dark/90 text-content"
            } px-[26px] py-5 rounded-lg w-full`}
            onClick={onCtaClick}
          >
            <span className="font-content text-base">{ctaText}</span>
            <MoveUpRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-5 items-start">
              <Check className="w-4 h-4 text-content mt-1 flex-shrink-0" />
              <div className="flex flex-col gap-2.5">
                <p className="font-content text-base text-content">{feature.text}</p>
                {feature.subtext && (
                  <p className="font-content text-xs text-content">{feature.subtext}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Section */}
        {additionalSection && (
          <div className="flex flex-col gap-4">
            <p className="font-content text-xs font-bold text-content">
              {additionalSection.title}
            </p>
            {additionalSection.features.map((feature, index) => (
              <div key={index} className="flex gap-5 items-start">
                <Check className="w-4 h-4 text-content mt-1 flex-shrink-0" />
                <div className="flex flex-col gap-2.5">
                  <p className="font-content text-base text-content">{feature.text}</p>
                  {feature.subtext && (
                    <p className="font-content text-xs text-content">{feature.subtext}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Details Button */}
        <Button
          variant="outline"
          className={`${
            isPremium
              ? "bg-primary-light border-content hover:bg-primary-light/90"
              : "bg-background-muted border-input-normal hover:bg-background/90"
          } px-[26px] py-5 rounded-lg w-full`}
          onClick={onDetailsClick}
        >
          <span className="font-content text-base text-content">{detailsButtonText}</span>
          <MoveUpRight className="w-4 h-4 text-content" />
        </Button>
      </div>
    </div>
  );
};

export default PricingCard;

