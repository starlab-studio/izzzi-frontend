"use client";
import React from "react";

interface PricingSwitchProps {
  selected: "annual" | "monthly";
  onChange: (value: "annual" | "monthly") => void;
}

const PricingSwitch: React.FC<PricingSwitchProps> = ({ selected, onChange }) => {
  return (
    <div className="bg-card-light border border-input-normal rounded-lg flex items-center gap-[10px] md:gap-[30px] p-2.5 md:pl-2.5 md:pr-10 md:py-2.5 w-full md:w-auto">
      <button
        onClick={() => onChange("annual")}
        className={`${
          selected === "annual"
            ? "bg-content text-white"
            : "bg-transparent text-content"
        } px-4 md:px-10 py-4 md:py-[18px] rounded-lg transition-colors flex-1 md:flex-none text-center`}
      >
        <p className="font-content text-base whitespace-nowrap">
          Annuel <span className="font-fantasy text-headline">-30%</span>
        </p>
      </button>
      
      <button
        onClick={() => onChange("monthly")}
        className={`${
          selected === "monthly"
            ? "bg-content text-white"
            : "bg-transparent text-content"
        } px-4 md:px-10 py-4 md:py-[18px] rounded-lg transition-colors flex-1 md:flex-none text-center`}
      >
        <p className="font-content text-base whitespace-nowrap">Mensuel</p>
      </button>
    </div>
  );
};

export default PricingSwitch;

