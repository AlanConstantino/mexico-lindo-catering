import { menuConfig } from "@/config/menu.config";
import { formatCurrency } from "@/lib/utils";

export function Extras() {
  return (
    <section id="extras" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display text-center text-[#006341] mb-4">
          A La Carte Extras
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Add these delicious extras to your event. Most items serve 40-50 people.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuConfig.extras.map((extra) => (
            <div
              key={extra.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-[#006341]">
                  {extra.name}
                </h3>
                <span className="text-xl font-bold text-[#ce1126]">
                  {formatCurrency(extra.price)}
                </span>
              </div>
              <p className="text-sm text-gray-500">{extra.unit}</p>
              {extra.description && (
                <p className="text-sm text-gray-600 mt-2">{extra.description}</p>
              )}
            </div>
          ))}
        </div>

        {/* Agua Fresca Flavors */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-display text-[#006341] mb-4 text-center">
            Agua Fresca Flavors
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {menuConfig.aguaFrescaFlavors.map((flavor) => (
              <span
                key={flavor}
                className="bg-[#a2fbcc] text-[#006341] px-4 py-2 rounded-full font-medium"
              >
                {flavor}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
