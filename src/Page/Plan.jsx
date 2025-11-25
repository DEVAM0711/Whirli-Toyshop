import React from "react";
import image from "../assets/image.png";
import sack from "../assets/sack.png";
import trunk from "../assets/trunk.png";
import chest from "../assets/chest.png";
import { FaCheck } from "react-icons/fa6";
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedPlan } from "../Redux/planSlice"

const plans = [
  {
    id: "toysack",
    name: "Toy Sack",
    description: "Good for giving our service a whirl (pun intended)",
    price: "£13.49",
    savings: "",
    tokensLine1: "Up to 80 Whirli Tokens available",
    tokensLine2: "Worth (£80)",
    image: sack,
    monthlyPrice: "19.99",
    upgradeTokens: "120",
    upgradeWorth: "80",
    upgradePrice: "3.96"
  },
  {
    id: "toyboy",
    name: "Toy boy",
    description: "Good for giving our service a whirl (pun intended)",
    price: "£19.99",
    savings: "Save £xx.xx per month",
    tokensLine1: "Up to 80 Whirl Tokens available ",
    tokensLine2: "(Worth: £160)",
    image: image,
    monthlyPrice: "25.99",
    upgradeTokens: "80",
    upgradeWorth: "160",
    upgradePrice: "3.96"
  },
  {
    id: "toytrunk",
    name: "Toy Trunk",
    description: "Good for giving our service a whirl (pun intended)",
    price: "£25.99",
    savings: "Save £xx.xx per month",
    tokensLine1: "Up to 160 Whirl Tokens available ",
    tokensLine2: "(Worth: £160)",
    image: trunk,
    badge: "Most Popular",
    monthlyPrice: "29.99",
    upgradeTokens: "80",
    upgradeWorth: "160",
    upgradePrice: "3.96"
  },
  {
    id: "toychest",
    name: "Toy Chest",
    description: "Good for giving our service a whirl (pun intended)",
    price: "£38.99",
    savings: "Save £xx.xx per month",
    tokensLine1: "240 Whirli Tokens available and even more ",
    image: chest,
    badge: "Best Value",
    monthlyPrice: "42.99",
    upgradeTokens: "80",
    upgradeWorth: "240",
    upgradePrice: "3.96"
  },
];

const PlanPage = ({ plan }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();


  return (
    <div className="bg-[#FFFFFF] min-h-screen w-full mx-auto text-[#3a0e7b] font-normal">
      <div className="w-full bg-[#e0f1f5] py-10">
        <div className="w-full max-w-[720px] mx-auto items-center mb-10 font-[maax]">
          <div className="text-sm m-2 border-b border-[#3a0e7b] pb-1 flex justify-between">
            <span className="text-[#3a0e7b] font-[Maax]">Tokens Used:</span>
            <span className="font-semibold font-[Maax]">123/160</span>
          </div>

          <h2 className="text-center text-2xl mt-6 mb-8 text-[#3a0e7b] font-[Maax-Mono]">
            First, choose your billing period
          </h2>

          <div className="overflow-x-auto">
            <div className="flex gap-4 w-[720px]  py-6 ">
              {["Monthly", "Every 3 months", "Every 6 months", "Yearly"].map(
                (period, index) => (
                  <div className="relative shrink-0 w-[165]" key={index}>
                    {index !== 0 && (
                      <div className="absolute -top-4 left-1/2 rotate-2 bg-[#FFF238] text-xs font-bold font-[Maax] px-2 py-[2px]">
                        Save {index * 5}%
                      </div>
                    )}
                    <button className=" py-3 min-w-[165px] h-10 border border-[#3a0e7b] text-[#3a0e7b] text-sm  bg-white hover:bg-[#3a0e7b] hover:text-white font-[Maax-Mono]">
                      {period}
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
          <p className="text-center text-sm text-[#444444] mb-4 block md:hidden">
            <span className="flex items-center justify-around gap-2">
              <FaArrowLeft />
              <span>Swipe to view more plans</span>
              <FaArrowRight />
            </span>
          </p>
        </div>
      </div>

      <div className="w-full max-w-[720px] text-center mb-12 mt-10 mx-auto">
        <h3 className=" text-[26px] font-[Maax-Mono] text-center">Now choose a plan that suits you</h3>
      </div>
      <div className="w-full max-w-[722px] text-center mx-auto">
        <div className="text-[13px] font-[Maax] text-[#3a0e7b] mt-4 flex text-center flex-wrap justify-around mb-6 gap-6">
          {[
            "First month’s delivery is FREE",
            "Change or cancel your plan anytime",
            "Some other kind of benefit here?"
          ].map((text, index) => (
            <div key={index} className="flex items-center space-x-2 w-fit">
              <FaCheck className="bg-[#FFF238] text-[#3a0e7b] text-xs font-bold  py-0.5 w-4 h-4 rounded-full" />
              <p className="m-0">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto px-4 w-full">
        <div className="w-full max-w-[1225px] flex gap-6  py-8 mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="relative flex justify-center shrink-0 w-72"
            >
              {plan.badge && (
                <div
                  className={`absolute -top-3 -right-3 rotate-2 text-xs font-bold font-[Maax] px-2 py-1 z-10
                  ${plan.badge === "Most Popular" ? "bg-[#6FE2D2] text-[#3a0e7b]" : "bg-[#FFF238] text-[#3a0e7b]"}`}
                >
                  {plan.badge}
                </div>
              )}

              <div className="bg-[#3a0e7b] text-white px-4 pt-16 pb-6 w-full text-center relative shadow-md flex flex-col justify-between">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16"
                />
                <div>
                  <h4 className="text-[28px] mb-1 font-[Maax-Mono] ">{plan.name}</h4>
                  <p className="text-sm mb-4 text-[#FFFFFF] font-[Maax]">{plan.description}</p>
                  <p className="text-[28px] text-[#FFF238] mb-1 font-[Maax-Mono]">
                    {plan.price}
                    <span className="text-sm font-normal">/mo</span>
                  </p>
                  <p className="text-xs text-[#FFFFFF] font-normal font-[Maax-Mono] mb-2">
                    {plan.savings}
                  </p>
                </div>
                <div className="mt-auto mb-4">
                  <div className="text-sm text-white flex items-start justify-center gap-2">
                    <span className="inline-block w-4 h-4 bg-[#FFF238] text-[10px] font-bold rounded-full text-center text-[#3A0E7B]  font-[Maax]">
                      W
                    </span>
                    <div className="flex flex-col text-left">
                      <span className="text-xs leading-tight font-[Maax]">
                        {plan.tokensLine1}
                      </span>
                      {plan.tokensLine2 && (
                        <span className="text-xs leading-tight text-[#FFF238] font-[Maax-Mono]">
                          {plan.tokensLine2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    dispatch(setSelectedPlan(plan));
                    navigate("/toyplan");
                  }}
                  className="mt-3 w-full border border-white text-white text-base py-2 hover:bg-white hover:text-[#3a0e7b] transition cursor-pointer font-[Maax-Mono]"
                >
                  CHOOSE THIS PLAN
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-[#444444] mb-4 block lg:hidden">
        <span className="flex items-center justify-around gap-2">
          <FaArrowLeft />
          <span>Swipe to view more plans</span>
          <FaArrowRight />
        </span>
      </p>
    </div>
  );
};

export default PlanPage;
