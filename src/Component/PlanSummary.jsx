import React from 'react';
import { FaInfoCircle, FaAngleDown } from "react-icons/fa";
import mums from "../assets/mums.png";
import gold from "../assets/gold.png";
import junior from "../assets/junior.png";
import winner from "../assets/winner.png";
import image from "../assets/image.png";
import boy from "../assets/boy.png";
import star from "../assets/star.png";
import car from "../assets/car.png";
import { useSelector } from 'react-redux';
import PlanModal from './Planmodel';
import { useState } from "react";

const PlanSummary = () => {
  const selectedPlan = useSelector((state) => state.plan.selectedPlan);
  if (!selectedPlan) {
    return <p>No plan selected.</p>;
  }
    const [showModal, setShowModal] = useState(false);
    const [showInput, setShowInput] = useState(false);
    const [couponCode, setCouponCode] = useState("");
  
    const toggleInput = () => setShowInput(!showInput);

  return (
    <div className="w-full lg:max-w-[489px] mx-auto text-[#3a0e7b] space-y-6 font-normal font-[Maax]">
      <div className="flex flex-col items-center justify-center text-center gap-3 sm:flex-row sm:justify-between sm:items-center">
        <h2 className="text-[26px] font-[Maax-Mono]">Plan Summary</h2>
        <span className="bg-[#E67526] text-[#f9f9f9] text-xs font-bold px-3 py-1 rounded-full font-[Maax-Mono]">
          Reserved for: 14:59
        </span>
      </div>

      <div className="bg-[#f9f9f9] p-2  space-y-4 shadow-sm">
        <div className="flex gap-4 items-start">
        <div>
    
      <div
        className="w-16 h-16 bg-[#3a0e7b] flex items-center justify-center shrink-0 cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <img
          src={selectedPlan.image}
          alt="product"
          className="w-10 h-10 object-contain"
        />
      </div>

      {showModal && <PlanModal onClose={() => setShowModal(false)} />}
    </div>

          <div className="flex-1">
            <div className="flex justify-between items-start">
              <p className="text-[16px] md:text-lg tracking-wide font-normal leading-none font-[Maax-Mono]"> {selectedPlan.name}</p>

              <div className="text-right leading-tight">
                <p className="text-[16px] md:text-xl font-normal text-[#3a0e7b] font-[Maax-Mono]">{selectedPlan.price}</p>
                <p className=" text-[10px] md:text-xs font-normal text-[#3a0e7b]">billed monthly</p>
              </div>
            </div>

            <div className="text-sm text-[#3a0e7b] flex items-center gap-1 mt-[2px] font-[Maax]">
              <span className="inline-block w-4 h-4 bg-[#FFF238] text-[10px] font-bold font-[Maax] rounded-full text-center text-[#3a0e7b] leading-4">W</span>
              <span className='text-xs font-[Maax]'>Includes <span className="font-bold text-[#3a0e7b] text-xs">120 Whirli Tokens</span></span>
            </div>

            <ul className="text-xs md:text-sm  list-disc pl-5 space-y-1 text-[#3a0e7b] mt-1 font-normal font-[Maax]">
              <li>Additional feature goes here</li>
              <li>Additional feature goes here</li>
              <li>Additional feature goes here</li>
            </ul>
          </div>
        </div>

        <label className="flex items-start gap-3 text-sm border-t border-gray-300 pt-3">
          <input
            type="checkbox"
            className="w-4 h-4 md:w-7 md:h-7 mt-1 shrink-0 accent-[#3a0e7b]"
            defaultChecked
          />
          <span className="leading-tight flex-1 text-[11px] font-normal md:text-[13px] font-[Maax]">
            <span className="text-sm sm:text-lg font-normal font-[Maax-Mono]">Add delivery booster?</span>{" "}
            <FaInfoCircle className="inline text-xs ml-1 w-4 h-4" />
            <br />
            Additional <span className='font-bold'>{selectedPlan.price}</span> / month for unlimited free standard deliveries and standard returns
          </span>
          <img src={car} alt="car" className="w-5 h-5 object-contain mt-1" />
        </label>
         
        <div className="mt-4">
    
      <div
        onClick={toggleInput}
        className="text-[9px] sm:text-sm underline text-[#3a0e7b] border-t border-gray-300 cursor-pointer pt-3 flex items-center justify-between gap-1"
      >
        Do you have a gift card, promo or referral code?
        <FaAngleDown className={`text-[10px] md:text-base transition-transform ${showInput ? "rotate-180" : ""}`} />
      </div>


      {showInput && (
        <div className="mt-3 flex items-center gap-3">
        <input
          type="text"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder="Enter code"
          className="flex-1 bg-white border-b px-3 py-2  text-sm focus:outline-none "
        />
        <p
          className="text-xs sm:text-sm text-[#3a0e7b] underline cursor-pointer font-medium whitespace-nowrap"
          onClick={() => alert(`Code "${couponCode}" applied!`)} 
        >
          Apply Code
        </p>
      </div>
      )}
    </div>


        <div className="pt-4 border-t border-gray-300 space-y-2 text-[#3a0e7b]">
          <div className="flex justify-between items-center text-lg ">
            <span className='text-base md:text-lg font-[Maax-Mono]'>Total to pay today</span>
            <span className=" text-base md:text-xl font-[Maax-Mono] font-bold">{selectedPlan.price}</span>
          </div>
          <p className="text-[11px] leading-snug text-[#3a0e7b] font-[Maax]">
            Based on the plan you selected above, you will be charged {selectedPlan.price} every month on the same date. Cancel anytime, no exit fees.
          </p>
          <p className="text-[11px] leading-snug text-[#3a0e7b] font-[Maax]">
            No tokens today. For security, we won’t post your full Whirli Token allowance until you complete a 3-month introductory plan milestone.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-4 justify-between">
        <img src={mums} alt="award" className="w-16 h-16 object-contain" />
        <img src={gold} alt="award" className="w-16 h-16 object-contain" />
        <img src={junior} alt="award" className="w-16 h-16 object-contain" />
        <img src={winner} alt="award" className="w-16 h-16 object-contain" />
      </div>

      <div className="flex gap-3 items-start bg-[#f9f9f9]   shadow-sm">
        <img src={boy} alt="testimonial" className="h-full object-cover aspect-square" />
        <div className="text-[11px] md:text-[13px] leading-snug text-[#3a0e7b]">
          <p className='pt-1 md:pt-5 font-[Maax] '>
          “We've been using Whirli since our baby was only a couple of weeks old, and it's been amazing! The ability to swap toys for every stage of development (or boredom!) is brilliant”
          </p>
          <p className="mt-2  text-[#3a0e7b] flex items-center justify-evenly gap-1 font-bold font-[Maax]">
            Andrea S, GB
            <span className="text-[10px] md:text-xs font-normal text-[#746c81]"> Verified Review</span>
            <img src={star} alt="rating" className="h-4  " />
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlanSummary;

