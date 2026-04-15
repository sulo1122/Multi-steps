         
import { useState } from "react";

export default function Step2({
  next,
  back,
  plan,
  setPlan,
  billing,
  setBilling,
}) {
  const plans = [
    { name: "Arcade", monthly: 9, yearly: 90 },
    { name: "Advanced", monthly: 12, yearly: 120 },
    { name: "Pro", monthly: 15, yearly: 150 },
  ];

  const selectPlan = (p) => {
    setPlan({
      name: p.name,
      price: billing === "monthly" ? p.monthly : p.yearly,
      type: billing,
    });
  };

  const toggleBilling = () => {
    const newType = billing === "monthly" ? "yearly" : "monthly";
    setBilling(newType);

    setPlan((prev) => ({
      ...prev,
      price:
        newType === "monthly"
          ? plans.find((p) => p.name === prev.name).monthly
          : plans.find((p) => p.name === prev.name).yearly,
      type: newType,
    }));
  };

  return (
    <div className="max-w-xl mx-auto p-5 md:p-8">
      
      
      <h2 className="text-2xl font-bold text-blue-950 mb-2">
        Select your plan
      </h2>

      <p className="text-gray-400 mb-6">
        You have the option of monthly or yearly billing.
      </p>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {plans.map((p) => (
          <div
            key={p.name}
            onClick={() => selectPlan(p)}
            className={`border rounded-xl p-5 cursor-pointer transition-all ${
              plan.name === p.name
                ? "border-purple-600 bg-blue-50"
                : "hover:border-purple-600"
            }`}
          >
            
            <div className="mb-6">
              {p.name === "Arcade" && (
                <div className="w-10 h-10 bg-orange-300 rounded-full flex items-center justify-center text-white text-lg">
                  🎮
                </div>
              )}

              {p.name === "Advanced" && (
                <div className="w-10 h-10 bg-pink-300 rounded-full flex items-center justify-center text-white text-lg">
                  🕹️
                </div>
              )}

              {p.name === "Pro" && (
                <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white text-lg">
                  👾
                </div>
              )}
            </div>

            
            <h3 className="font-bold text-blue-950">{p.name}</h3>

            <p className="text-gray-400 text-sm">
              ${billing === "monthly" ? p.monthly : p.yearly}/
              {billing === "monthly" ? "mo" : "yr"}
            </p>
          </div>
        ))}
      </div>

      
      <div className="flex justify-center items-center gap-6 mt-8 bg-blue-50 py-3 rounded-lg">
        <span
          className={`font-medium ${
            billing === "monthly"
              ? "text-blue-950"
              : "text-gray-400"
          }`}
        >
          Monthly
        </span>

        <div
          onClick={toggleBilling}
          className="w-12 h-6 bg-blue-950 rounded-full flex items-center px-1 cursor-pointer"
        >
          <div
            className={`w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
              billing === "yearly" ? "translate-x-6" : ""
            }`}
          ></div>
        </div>

        <span
          className={`font-medium ${
            billing === "yearly"
              ? "text-blue-950"
              : "text-gray-400"
          }`}
        >
          Yearly
        </span>
      </div>

      
      <div className="flex justify-between pt-[70px] mt-10">
        <button
          onClick={back}
          className="text-gray-500 hover:text-black"
        >
          Go Back
        </button>

        <button
          onClick={next}
          className="bg-blue-950 text-white px-6 py-2 rounded"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

