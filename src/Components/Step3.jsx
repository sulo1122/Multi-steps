
import { useState } from "react";

export default function Step3({ next, back, addons, setAddons, billing }) {
  const items = [
    {
      name: "Online service",
      desc: "Access to multiplayer games",
      price: { monthly: 1, yearly: 10 },
    },
    {
      name: "Larger storage",
      desc: "Extra 1TB of cloud save",
      price: { monthly: 2, yearly: 20 },
    },
    {
      name: "Customizable profile",
      desc: "Custom theme on your profile",
      price: { monthly: 2, yearly: 20 },
    },
  ];

  const toggle = (item) => {
    const exists = addons.find((a) => a.name === item.name);

    if (exists) {
      setAddons(addons.filter((a) => a.name !== item.name));
    } else {
      setAddons([...addons, item]);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-5 md:px-[50px] pt-6 md:pt-[44px]">
      
    
      <h2 className="text-2xl font-bold text-blue-950 mb-2">
        Pick add-ons
      </h2>

      <p className="text-gray-400 mb-6">
        Add-ons help enhance your gaming experience.
      </p>

      
      <div className="space-y-4 w-full md:w-[432px]">
        {items.map((item) => {
          const active = addons.some((a) => a.name === item.name);

          return (
            <div
              key={item.name}
              onClick={() => toggle(item)}
              className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition ${
                active
                  ? "border-purple-600 bg-blue-50"
                  : "hover:border-purple-600"
              }`}
            >
              
              <div className="flex items-center gap-4">
                
                
                <div
                  className={`w-5 h-5 border rounded flex items-center justify-center ${
                    active
                      ? "bg-purple-600 border-purple-600"
                      : "border-gray-300"
                  }`}
                >
                  {active && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>

                
                <div>
                  <p className="font-semibold text-blue-950">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </div>

              
              <p className="text-purple-600 font-medium text-sm md:text-base">
                +${item.price[billing]}/
                {billing === "monthly" ? "mo" : "yr"}
              </p>
            </div>
          );
        })}
      </div>

      
      <div className="flex justify-between mt-10 md:mt-12">
        <button
          onClick={back}
          className="text-gray-400 hover:text-blue-950"
        >
          Go Back
        </button>

        <button
          onClick={next}
          className="bg-blue-950 text-white px-6 py-2 rounded-lg pt-[10px]"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}