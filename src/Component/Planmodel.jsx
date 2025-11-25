import React from "react";
import { X } from "lucide-react";
import { useSelector } from 'react-redux';
import { FaCircleCheck } from "react-icons/fa6";

const PlanModal = ({ onClose }) => {
  const selectedPlan = useSelector((state) => state.plan.selectedPlan);

  return (
    <div className="fixed inset-0 z-50 bg-white/10 backdrop-blur-md flex items-center justify-center px-4">
      <div className="bg-white shadow-lg max-w-2xl w-full relative p-6 sm:max-h-none sm:overflow-visible max-h-[90vh] overflow-y-auto ">

        <button
          className="absolute top-4 right-4 text-[#3a0e7b] hover:text-black cursor-pointer"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="flex items-center justify-between mb-6 mt-4">
          <div className="flex items-center space-x-3">
            <img
              src={selectedPlan.image}
              alt="Toy Box"
              className="w-10 h-10"
            />
            <div>
              <h2 className="text-lg font-normal text-[#3a0e7b] font-[Maax-Mono]">{selectedPlan.name}</h2>
              <div className="text-sm text-[#3a0e7b] flex items-center gap-1 mt-[2px] font-[Maax]">
                <span className="inline-block w-2 sm:w-4  h-4 sm:h-4 bg-[#FFF238] text-[10px] sm:text-xs font-bold rounded-full text-center text-[#3a0e7b] leading-4">W</span>
                <span className="text-[10px] sm:text-xs">Includes <span className="font-bold text-[10px] sm:text-xs">120 Whirli Tokens</span></span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[20px] font-normal text-[#3a0e7b] font-[Maax-Mono]">{selectedPlan.price}</p>
            <p className="text-[10px] sm:text-xs font-[Maax] text-[#3a0e7b]">billed monthly</p>
          </div>
        </div>

        <ul className="space-y-4 text-sm text-[#3a0e7b] font-[Maax] font-normal">
          {[
            {
              title: "Unlimited Swaps",
              text: "no limits on the number of swaps, or toys you want to borrow in your plan. So giving a quick example like, if you did 4 toy swaps in one month, with a Toy Sack (you can borrow up to £80 worth of toys in each swap), you get 4 x £80 = £320 toys per month. You can even double this to £620 toys per month, with Swifter Swaps (see below)."
            },
            {
              title: "Swifter Swaps",
              text: "with this, you can place your next order/swap before returning your current order, so no downtime just playtime! We also offer next day delivery, if ordered before 11am."
            },
            {
              title: "Cleaning and Safety",
              text: `We have the highest cleaning standards and safety protocols, so when you receive your products, you know they’ve been cleaned in line with the manufacturers guidelines, as well as Whirli's internal cleaning and safety procedures (<a href="#" class="underline text-blue-600">safety procedures</a> should be hyperlinked to a cleaning/safety video TBD).`
            },
            {
              title: "Swap as often or little as you like",
              text: "you can send one or all of your toys back during your subscription, giving you the flexibility to choose what you want to keep, and what you want to borrow next."
            },
            {
              title: "End to End Guaranteed Service",
              text: "All products come with packaging removed, pre-assembled and with working batteries and manuals, with our 100% Organic Cotton bags. If you don’t like something, just swap it out, or if something isn’t working (which is very rare) we will get a new product out to you."
            },
            {
              title: "Home collection service",
              text: "when you're done playing with your toys, Royal Mail will collect your toys with the home collection service, they will even bring the delivery labels!"
            }
          ].map((feature, index) => (
            <li key={index} className="flex items-start gap-6">
              <FaCircleCheck className="text-[#3a0e7b] w-5 h-5 mt-1 shrink-0" />
              <p>
                <span className="font-bold">{feature.title}</span> –{" "}
                <span dangerouslySetInnerHTML={{ __html: feature.text }} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PlanModal;
