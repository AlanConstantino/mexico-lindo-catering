"use client";

import { Check } from "lucide-react";
import { menuConfig } from "@/config/menu.config";

interface MeatSelectorProps {
  selectedMeats: string[];
  onMeatsChange: (meats: string[]) => void;
}

export function MeatSelector({ selectedMeats, onMeatsChange }: MeatSelectorProps) {
  const maxMeats = menuConfig.meatsIncluded;

  const toggleMeat = (meatId: string) => {
    if (selectedMeats.includes(meatId)) {
      onMeatsChange(selectedMeats.filter((id) => id !== meatId));
    } else if (selectedMeats.length < maxMeats) {
      onMeatsChange([...selectedMeats, meatId]);
    }
  };

  const meatsByCategory = {
    meat: menuConfig.meats.filter((m) => m.category === "meat"),
    seafood: menuConfig.meats.filter((m) => m.category === "seafood"),
    vegetarian: menuConfig.meats.filter((m) => m.category === "vegetarian"),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#006341]">
          Select Your Meats
        </h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          selectedMeats.length === maxMeats
            ? "bg-[#006341] text-white"
            : "bg-gray-200 text-gray-700"
        }`}>
          {selectedMeats.length} / {maxMeats} selected
        </span>
      </div>

      {/* Meat Options */}
      <div className="space-y-6">
        {/* Regular Meats */}
        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Meat
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {meatsByCategory.meat.map((meat) => {
              const isSelected = selectedMeats.includes(meat.id);
              const isDisabled = !isSelected && selectedMeats.length >= maxMeats;

              return (
                <button
                  key={meat.id}
                  type="button"
                  onClick={() => toggleMeat(meat.id)}
                  disabled={isDisabled}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all
                    ${isSelected
                      ? "border-[#006341] bg-[#006341] text-white"
                      : isDisabled
                        ? "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                        : "border-gray-200 hover:border-[#006341]/50"
                    }
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check size={16} />
                    </div>
                  )}
                  <span className="font-medium">{meat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Seafood */}
        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Seafood
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {meatsByCategory.seafood.map((meat) => {
              const isSelected = selectedMeats.includes(meat.id);
              const isDisabled = !isSelected && selectedMeats.length >= maxMeats;

              return (
                <button
                  key={meat.id}
                  type="button"
                  onClick={() => toggleMeat(meat.id)}
                  disabled={isDisabled}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all
                    ${isSelected
                      ? "border-[#ce1126] bg-[#ce1126] text-white"
                      : isDisabled
                        ? "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                        : "border-gray-200 hover:border-[#ce1126]/50"
                    }
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check size={16} />
                    </div>
                  )}
                  <span className="font-medium">{meat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vegetarian */}
        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">
            Vegetarian
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {meatsByCategory.vegetarian.map((meat) => {
              const isSelected = selectedMeats.includes(meat.id);
              const isDisabled = !isSelected && selectedMeats.length >= maxMeats;

              return (
                <button
                  key={meat.id}
                  type="button"
                  onClick={() => toggleMeat(meat.id)}
                  disabled={isDisabled}
                  className={`
                    relative p-4 rounded-xl border-2 transition-all
                    ${isSelected
                      ? "border-[#a2fbcc] bg-[#006341] text-white"
                      : isDisabled
                        ? "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                        : "border-gray-200 hover:border-[#006341]/50"
                    }
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check size={16} />
                    </div>
                  )}
                  <span className="font-medium">{meat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {selectedMeats.length < maxMeats && (
        <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
          Please select {maxMeats - selectedMeats.length} more meat option{maxMeats - selectedMeats.length > 1 ? "s" : ""} to continue.
        </p>
      )}
    </div>
  );
}
