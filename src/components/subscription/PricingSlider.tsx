"use client";
import React, { useState } from "react";

interface PricingSliderProps {
  onChange?: (value: number) => void;
  billingPeriod?: "annual" | "monthly";
}

const PricingSlider: React.FC<PricingSliderProps> = ({ 
  onChange, 
  billingPeriod = "annual" 
}) => {
  const [value, setValue] = useState(7);

  const markers = [1, 5, 10, 15, 20];
  
  const getPricePerClass = (classes: number): number => {
    if (billingPeriod === "monthly") {
      if (classes <= 5) return 25;
      if (classes <= 10) return 22;
      if (classes <= 15) return 20;
      return 17;
    } else {
      if (classes <= 5) return 19;
      if (classes <= 10) return 17;
      if (classes <= 15) return 15;
      return 13;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value);
    setValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="flex flex-col gap-8 md:gap-10 w-full">
      <div className="relative w-full pb-12">
        <div className="relative h-2 bg-secondary-light rounded-lg">
          <div
            className="absolute h-2 bg-primary-dark rounded-lg"
            style={{ width: `${((value - 1) / 19) * 100}%` }}
          />
          
          {markers.map((marker) => (
            <div
              key={marker}
              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-secondary-light"
              style={{ left: `${((marker - 1) / 19) * 100}%` }}
            />
          ))}
        </div>

        <input
          type="range"
          min="1"
          max="20"
          value={value}
          onChange={handleChange}
          className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
        />

        <div
          className="absolute top-0 -translate-x-1/2 -translate-y-full -mt-2"
          style={{ left: `${((value - 1) / 19) * 100}%` }}
        >
          <div className="bg-primary-dark rounded-[40px] px-3.5 py-1.5 whitespace-nowrap">
            <p className="font-content text-base md:text-sm font-bold text-secondary-light">
              {value} {value === 1 ? "classe" : "classes"}
            </p>
          </div>
        </div>

        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-secondary-light border-2 border-primary-dark rounded-full pointer-events-none"
          style={{ left: `${((value - 1) / 19) * 100}%` }}
        />

        <div className="flex justify-between mt-4 px-0.5 relative">
          {markers.map((marker) => (
            <p
              key={marker}
              className="font-content text-xs text-content absolute -translate-x-1/2"
              style={{ left: `${((marker - 1) / 19) * 100}%` }}
            >
              {marker === 20 ? "+20" : marker}
            </p>
          ))}
        </div>
      </div>

      {value >= 20 ? (
        <div className="flex flex-col gap-3.5">
          <p className="font-content text-base text-content text-center">
            Pour un devis personnalisé adapté à vos besoins
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          <div className="flex items-end gap-1">
            <h3 className="font-title text-[58px] leading-[1.25] text-content">
              {getPricePerClass(value)}€
            </h3>
            <div className="flex items-end gap-1 font-content text-xs font-bold text-content pb-2">
              <p>par mois</p>
              <p>/</p>
              <p>par classe</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingSlider;

