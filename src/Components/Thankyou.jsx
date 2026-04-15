export default function ThankYou() {
  return (
    <div className="flex items-center justify-center w-full p-10">
      
    
      <div className="bg-white w-full max-w-md mx-auto pt-[100px] p-10 rounded-xl shadow-2xl text-center">
        
        
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-pink-300 to-red-400 rounded-full flex items-center justify-center mb-6">
          
          <div className="bg-white rounded-full w-10 h-10  ">
                     <span className="text-red-400  text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m5 14l3.5 3.5L19 6.5"/></svg></span>

          </div>
        </div>
        

        
        <h2 className="text-3xl font-bold text-blue-950 mb-4">
          Thank you!
        </h2>

        
        <p className="text-gray-400 leading-relaxed">
          Thanks for confirming your subscription! We hope you have fun 
          using our platform. If you ever need support, please feel free 
          to email us at support@Suleman.com.
        </p>

      </div>
    </div>
  );
}