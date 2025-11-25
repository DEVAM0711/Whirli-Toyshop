import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ToyPlan = () => {
  const navigate = useNavigate();
  const selectedPlan = useSelector((state) => state.plan.selectedPlan);

  if (!selectedPlan) return <div className="text-white p-8">No plan selected.</div>;

  const {
    image,
    name,
    description,
    price,
    savings,
    monthlyPrice,
    tokensLine1,
    upgradeTokens,
    upgradeWorth,
    upgradePrice,
    tokensLine2
  } = selectedPlan;

  return (
    <div className="w-full bg-[#3b0a75] min-h-screen  flex flex-col items-center justify-center px-4 py-10 text-white font-normal">
      <div className="flex flex-col md:flex-row gap-24 mb-10  w-full  pt-8 justify-center items-center md:items-start">
        <div className="relative bg-[#2D0D5D] p-6 pt-16 w-full max-w-[296px] text-center">
          <img
            src={image}
            alt=""
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16"
          />
          <span className="absolute -top-3 -right-3 rotate-2 bg-[#FFF238] text-purple-900 text-[11px] font-bold px-2 py-1 font-[Maax]">
            Selected Plan
          </span>

          <h2 className="text-[28px] font-normal tracking-widest mb-1 font-[Maax-Mono]">{name}</h2>
          <p className="text-sm  font-normal text-[#FFFFFF] mb-4 font-[Maax]">{description}</p>

          <div className="text-[28px]  font-normal text-[#FFF238] mb-2 font-[Maax-Mono]">
            {price}
            <span className="text-base font-normal text-[#FFF238] font-[Maax-Mono]">/mo</span>
          </div>
          <p className="text-sm text-[#FFFFFF] mb-4">{savings}</p>

          <div className="flex items-center mb-4 gap-2 text-sm whitespace-nowrap justify-start">
            <span className="inline-block w-4 h-4 bg-[#FFF238] text-[10px] font-bold rounded-full text-center text-[#3a0e7b] font-[Maax]">
              w
            </span>
            <div className="flex flex-col text-left">
              <span className="text-sm  font-normal leading-tight font-[Maax]">
                {tokensLine1}
              </span>
              {tokensLine2 && (
                <span className="text-xs  font-normal leading-tight text-[#FFF238] font-[Maax-Mono]">
                  {tokensLine2}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className=" rounded-lg w-full max-w-[400px]  text-center md:text-left">
          <p className=" text-[20px] md:text-[28px]  mb-2 font-normal font-[Maax-Mono]">Upgrade to 3 month plan</p>
          <p className="text-xs  font-normal md:text-sm text-[#FFFFFF] mb-4 font-[Maax]">
            Good for giving our service a whirl (pun intended)
          </p>

          <div className="text-[28px] text-[#FFF238] mb-1 font-[Maax-Mono]">
            £{monthlyPrice}<span className="text-base font-normal text-[#FFF238] font-[Maax-Mono]">/mo</span>
          </div>
          <p className="text-xs text-[#FFFFFF] mb-4 font-[Maax-Mono]">Save £xx.xx per month</p>

          <div className="flex items-center mb-4 gap-2">
            <span className="inline-block w-4 h-4 bg-[#FFF238] text-[10px] font-bold font-[Maax] rounded-full text-center text-[#3a0e7b] ">
              w
            </span>
            <p className="text-xs md:text-sm  font-normal font-[Maax]">
              Up to <span className="font-bold text-white font-[Maax]">{upgradeTokens} Whirli Tokens</span> available <span className="text-[10px] md:text-xs font-normal text-yellow-300 font-[Maax-Mono]">Worth (£{upgradeWorth})</span>
            </p>
          </div>

          <button
            className="w-full border border-white py-3 text-white  text-base hover:bg-white hover:text-purple-800 transition cursor-pointer font-[Maax-Mono]"
            onClick={() => navigate('/payment')}
          >
            YES - UPGRADE FOR £{upgradePrice}
          </button>

        </div>
      </div>

      <button className="hidden md:block text-[13px] underline tracking-wider hover:text-[#FFF238] cursor-pointer font-[Maax-Mono]">
        NO THANKS,I DON’T WANT TO UPGRADE
      </button>
    </div>
  );
};

export default ToyPlan;
