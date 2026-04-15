
import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import Step1 from "./Components/Step1";
import Step2 from "./Components/Step2";
import Step3 from "./Components/Step3";
import Step4 from "./Components/Step4";
import ThankYou from "./Components/Thankyou";

export default function App() {
  const [step, setStep] = useState(2);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [plan, setPlan] = useState({ name: "Arcade", price: 9, type: "monthly" });
  const [billing, setBilling] = useState("monthly");
  const [addons, setAddons] = useState([]);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 p-3 md:p-6">
      
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row 
      p-3 md:p-[13px] 
      w-full max-w-[900px] 
      h-auto md:h-[600px] 
      overflow-hidden">
        
        <Sidebar step={step} />

        <div className="p-5 md:p-8 flex-1 overflow-y-auto">
          
          {step === 1 && <Step1 form={form} setForm={setForm} next={next} />}
          
          {step === 2 && (
            <Step2
              next={next}
              back={back}
              plan={plan}
              setPlan={setPlan}
              billing={billing}
              setBilling={setBilling}
            />
          )}

          {step === 3 && (
            <Step3
              next={next}
              back={back}
              addons={addons}
              setAddons={setAddons}
              billing={billing}
            />
          )}

          {step === 4 && (
            <Step4
              back={back}
              next={next}
              plan={plan}
              addons={addons}
              billing={billing}
            />
          )}

          {step === 5 && <ThankYou />}
        
        </div>
      </div>
    </div>
  );
}
