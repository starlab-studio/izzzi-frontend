"use client";
import React from "react";

interface PricingSwitchProps {
  selected: "annual" | "monthly";
  onChange: (value: "annual" | "monthly") => void;
}

const PricingSwitch: React.FC<PricingSwitchProps> = ({ selected, onChange }) => {
  return (
    <div className="bg-background-muted border border-input-normal rounded-lg flex items-center gap-[30px] pl-2.5 pr-10 py-2.5">
      <button
        onClick={() => onChange("annual")}
        className={`${
          selected === "annual"
            ? "bg-content text-background-muted"
            : "bg-transparent text-content"
        } px-10 py-[18px] rounded-lg transition-colors`}
      >
        <p className="font-content text-base">
          Annuel <span className="font-fantasy text-[22px]">-30%</span>
        </p>
      </button>
      
      <button
        onClick={() => onChange("monthly")}
        className={`${
          selected === "monthly"
            ? "bg-content text-background-muted"
            : "bg-transparent text-content"
        } px-10 py-[18px] rounded-lg transition-colors`}
      >
        <p className="font-content text-base">Mensuel</p>
      </button>
    </div>
  );
};

export default PricingSwitch;

