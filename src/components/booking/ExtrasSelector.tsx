"use client";

import { Plus, Minus } from "lucide-react";
import { menuConfig } from "@/config/menu.config";
import { formatCurrency } from "@/lib/utils";

interface ExtraSelection {
  id: string;
  quantity: number;
}

interface ExtrasSelectorProps {
  selectedExtras: ExtraSelection[];
  onExtrasChange: (extras: ExtraSelection[]) => void;
}

export function ExtrasSelector({ selectedExtras, onExtrasChange }: ExtrasSelectorProps) {
  const getQuantity = (extraId: string) => {
    const found = selectedExtras.find((e) => e.id === extraId);
    return found ? found.quantity : 0;
  };

  const updateQuantity = (extraId: string, delta: number) => {
    const currentQty = getQuantity(extraId);
    const newQty = Math.max(0, currentQty + delta);

    if (newQty === 0) {
      onExtrasChange(selectedExtras.filter((e) => e.id !== extraId));
    } else {
      const existing = selectedExtras.find((e) => e.id === extraId);
      if (existing) {
        onExtrasChange(
          selectedExtras.map((e) =>
            e.id === extraId ? { ...e, quantity: newQty } : e
          )
        );
      } else {
        onExtrasChange([...selectedExtras, { id: extraId, quantity: newQty }]);
      }
    }
  };

  const calculateTotal = () => {
    return selectedExtras.reduce((total, selection) => {
      const extra = menuConfig.extras.find((e) => e.id === selection.id);
      return total + (extra ? extra.price * selection.quantity : 0);
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#006341]">
          Add Extras (Optional)
        </h3>
        {selectedExtras.length > 0 && (
          <span className="text-lg font-bold text-[#ce1126]">
            +{formatCurrency(calculateTotal())}
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {menuConfig.extras.map((extra) => {
          const quantity = getQuantity(extra.id);
          const isPerItem = extra.unit === "each";

          return (
            <div
              key={extra.id}
              className={`
                p-4 rounded-xl border-2 transition-all
                ${quantity > 0 ? "border-[#006341] bg-[#006341]/5" : "border-gray-200"}
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-[#006341]">{extra.name}</h4>
                  <p className="text-sm text-gray-500">{extra.unit}</p>
                  {extra.description && (
                    <p className="text-xs text-gray-400 mt-1">{extra.description}</p>
                  )}
                </div>
                <span className="font-bold text-[#ce1126]">
                  {formatCurrency(extra.price)}
                </span>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateQuantity(extra.id, -1)}
                    disabled={quantity === 0}
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-colors
                      ${quantity > 0
                        ? "bg-[#006341] text-white hover:bg-[#004d31]"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }
                    `}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(extra.id, isPerItem ? 10 : 1)}
                    className="w-8 h-8 rounded-full bg-[#006341] text-white flex items-center justify-center hover:bg-[#004d31] transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {quantity > 0 && (
                  <span className="text-sm font-medium text-[#006341]">
                    {formatCurrency(extra.price * quantity)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Agua Fresca Note */}
      <div className="bg-[#a2fbcc]/30 rounded-xl p-4 text-sm text-[#006341]">
        <strong>Agua Fresca Flavors:</strong>{" "}
        {menuConfig.aguaFrescaFlavors.join(", ")}
      </div>
    </div>
  );
}
