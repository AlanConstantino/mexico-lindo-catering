import { menuConfig } from "@/config/menu.config";

export function Menu() {
  const meatOptions = menuConfig.meats.filter((m) => m.category === "meat");
  const seafoodOptions = menuConfig.meats.filter((m) => m.category === "seafood");
  const vegOptions = menuConfig.meats.filter((m) => m.category === "vegetarian");

  return (
    <section id="menu" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-display text-center text-[#006341] mb-4">
          Our Menu
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose your {menuConfig.meatsIncluded} meats from our delicious selection
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Meat Options */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-[#ce1126] text-white p-4">
              <h3 className="text-xl font-display text-center">Meat</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {meatOptions.map((meat) => (
                  <li
                    key={meat.id}
                    className="flex items-center gap-2 text-lg"
                  >
                    <span className="w-2 h-2 bg-[#006341] rounded-full" />
                    {meat.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Seafood Options */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-[#006341] text-white p-4">
              <h3 className="text-xl font-display text-center">Seafood</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {seafoodOptions.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 text-lg"
                  >
                    <span className="w-2 h-2 bg-[#ce1126] rounded-full" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vegetarian Options */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-[#a2fbcc] text-[#006341] p-4">
              <h3 className="text-xl font-display text-center">Vegetarian</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {vegOptions.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 text-lg"
                  >
                    <span className="w-2 h-2 bg-[#006341] rounded-full" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
