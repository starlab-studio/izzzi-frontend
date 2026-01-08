"use client";
import React from "react";

interface PricingSwitchProps {
  selected: "annual" | "monthly";
  onChange: (value: "annual" | "monthly") => void;
  disabledAnnual?: boolean;
  disabledMonthly?: boolean;
}

const PricingSwitch: React.FC<PricingSwitchProps> = ({
  selected,
  onChange,
  disabledAnnual = false,
  disabledMonthly = false,
}) => {
  return (
    <div className="bg-card-light border border-input-normal rounded-lg flex items-center gap-3.5 p-2.5 md:pl-2.5 md:w-auto">
      <button
        onClick={() => !disabledAnnual && onChange("annual")}
        disabled={disabledAnnual}
        className={`${
          selected === "annual"
            ? "bg-content text-white"
            : "bg-transparent text-content"
        } ${
          disabledAnnual ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        } px-4 md:px-10 py-4 md:py-[18px] rounded-lg transition-colors flex-1 md:flex-none text-center`}
      >
        <p className="font-content text-base whitespace-nowrap">
          Annuel <span className="font-fantasy text-headline">-30%</span>
        </p>
      </button>

      <button
        onClick={() => !disabledMonthly && onChange("monthly")}
        disabled={disabledMonthly}
        className={`${
          selected === "monthly"
            ? "bg-content text-white"
            : "bg-transparent text-content"
        } ${
          disabledMonthly ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        } px-4 md:px-10 py-4 md:py-[18px] rounded-lg transition-colors text-center`}
      >
        <p className="font-content text-base whitespace-nowrap">Mensuel</p>
      </button>
    </div>
  );
};

export default PricingSwitch;
