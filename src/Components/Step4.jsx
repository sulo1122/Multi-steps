export default function Step4({ plan, addons, billing, back, next }) {
  const addonsTotal = addons.reduce((acc, item) => acc + item.price[billing], 0);
  const total = plan.price + addonsTotal;

  return (
    <div className="p-12">
      <h2 className="text-2xl font-bold mb-6">Finishing up</h2>

      <div className="bg-blue-50 p-[30px] rounded-lg">
        <div className="flex justify-between border-b pb-3 mb-3">
          <p>
            {plan.name} ({billing})
          </p>
          <p>
            ${plan.price}/{billing === "monthly" ? "mo" : "yr"}
          </p>
        </div>

        {addons.map((item) => (
          <div key={item.name} className="flex justify-between mt-[10px] mb-[10px] text-gray-500">
            <p>{item.name}</p>
            <p>
              +${item.price[billing]}/{billing === "monthly" ? "mo" : "yr"}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <p>Total</p>
        <p className="font-bold text-purple-600">
          ${total}/{billing === "monthly" ? "mo" : "yr"}
        </p>
      </div>
            <div className="flex justify-between mt-10 pt-[50px]">
        <button onClick={back} className="text-gray-400 hover:text-blue-950">
          Go Back
        </button>
        <button
          onClick={next}  
          className="bg-purple-600 text-white px-6 py-2 rounded-lg"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}