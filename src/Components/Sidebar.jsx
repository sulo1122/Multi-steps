

export default function Sidebar({ step }) {
  const steps = ["YOUR INFO", "SELECT PLAN", "ADD-ONS", "SUMMARY"];

  return (
    <div className="bg-[#483EFF] text-white rounded-lg 
    flex md:flex-col justify-center md:justify-start 
    items-center md:items-start 
    w-full md:w-1/3 
    py-20 md:py-6 px-4 md:px-5 relative overflow-hidden">

     
      <div className="flex md:flex-col gap-4 md:gap-6 z-10">  
        {steps.map((item, i) => (
          <div key={i} className="flex items-center gap-3 md:gap-4">
            
            
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                step === i + 1
                  ? "bg-blue-200 text-black border-none"
                  : "border-white"
              }`}
            >
              {i + 1}
            </div>

            
            <div className="hidden md:block">
              <p className="text-xs opacity-70">STEP {i + 1}</p>
              <p className="font-bold text-sm">{item}</p>
            </div>

          </div>
        ))}
      </div>

     
      <img
        className="absolute -bottom-5 -left-0 z-9"
        src="sidebar.png"
        alt="Sidebar"
      />
    </div>
  );
}