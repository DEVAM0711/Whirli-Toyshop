import React from "react";
import bubble from "../assets/bubble.png"


const Footer = () => {
  return (
    <div className="fixed bottom-4 left-4 xl:static xl:bottom-auto xl:left-auto xl:pe-36 flex justify-end z-2">

      <div className="block md:hidden">
        <img
          src={bubble}
          alt="bubble"
          className="w-16 h-16 object-contain"
        />
      </div>

      <div className="fixed -bottom-2 right-28 z-50 hidden md:flex items-center p-2  gap-2 bg-[#FEB8EE] max-w-[332px] h-[66px]">
         <img src={bubble} alt="Mascot" className="w-12 h-12 object-contain" />
         <p className="text-[#3A0E7B] text-sm font-normal font-mono tracking-widest uppercase">
           Need help? Chat to an expert
         </p>
       </div>
    </div>
  );
};

export default Footer;




