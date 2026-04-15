  
import { useState } from "react";

export default function Step1({ form, setForm, next }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = "Required";
    if (!form.email) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid";
    if (!form.phone) e.phone = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) next();
  };

  return (
    <div className="p-5 md:p-10 w-full max-w-[482px] mx-auto">
      
      
      <h2 className="text-2xl font-bold mb-2">Personal info</h2>

      <p className="text-gray-500 mb-6">
        Please provide your name, email address, and phone number.
      </p>

      
      <div className="mb-4">
        <label className="text-sm">Name</label>
        <input
          className="w-full border p-2 rounded mt-1"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.name}
          </p>
        )}
      </div>

    
      <div className="mb-4">
        <label className="text-sm">Email</label>
        <input
          className="w-full border p-2 rounded mt-1"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email}
          </p>
        )}
      </div>

      
      <div className="mb-6">
        <label className="text-sm">Phone</label>
        <input
          className="w-full border p-2 rounded mt-1"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">
            {errors.phone}
          </p>
        )}
      </div>

      
      <div className="flex justify-end mt-8 md:mt-12">
        <button
          onClick={handleNext}
          className="bg-blue-950 text-white px-6 py-2 rounded"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

