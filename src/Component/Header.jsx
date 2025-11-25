import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { useLocation } from 'react-router-dom';
import { FaUserCircle, FaHeart } from "react-icons/fa";
import { GiShoppingBag } from "react-icons/gi";
import { useSelector } from 'react-redux';
import RightPopup from "../Component/RightPopup"
const Header = () => {
  const location = useLocation();
  const firstName = useSelector((state) => state.user.firstName);

  const isProductPage = location.pathname === '/products';
  const isPlanPage = location.pathname === '/plans';
  const isToyPlanPage = location.pathname === '/toyplan';
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const getStepMarkup = () => {
    const steps = [
      { label: 'Choose your plan' },
      { label: 'Create your account' },
      { label: 'Start borrowing!' },
    ];


    return steps.map((step, index) => {
      const stepNum = index + 1;

      const isCurrent =
        (isPlanPage && index === 0) ||
        (isToyPlanPage && index === 0) ||
        (!isProductPage && !isPlanPage && !isToyPlanPage && index === 1) ||
        (isProductPage && index === 2);

      const isHiddenOnMobile =
        (isPlanPage || isToyPlanPage) && index !== 0 ||
        (!isPlanPage && !isToyPlanPage && index !== 1) ||
        (isProductPage && index !== 0);

      return (
        <div key={index} className={`${isHiddenOnMobile ? 'hidden md:block ' : ''}`}>
          <span
            className={`px-1 mr-1 ${isCurrent
              ? 'bg-[#3a0e7b] text-[#FFF238] font-bold'
              : 'bg-[#FFF238] text-[#3a0e7b]'
              }`}
          >
            {stepNum}
          </span>
          <span className={isCurrent ? 'font-bold' : ''}>{step.label}</span>
        </div>
      );
    });
  };


  return (
    <div className="relative bg-[#6FE2D2] flex flex-col items-center justify-start pt-9 font-[Maax-Mono]">
      <img src={logo} alt="Whirli Logo" className="relative w-[70px] h-[56px]" />

      {isProductPage && (
        <div className="absolute right-4 hidden sm:flex items-center gap-4">
          {[FaUserCircle, FaHeart, GiShoppingBag].map((Icon, index) => (
            <button
              key={index}
              onClick={() => {
                if (Icon === GiShoppingBag) {
                  setIsPopupOpen(true);
                }
              }}
              className="w-8 h-8 flex justify-center items-center bg-[#3a0e7b] rounded-full text-white cursor-pointer"
            >
              <Icon />
            </button>
          ))}

          {isPopupOpen && <RightPopup onClose={() => setIsPopupOpen(false)} />}
        </div>
      )}

      <div className="w-full flex items-center justify-around gap-4 mt-10 text-[16px] md:text-sm font-normal text-[#3a0e7b] max-w-[664px] h-[25px]">
        {getStepMarkup()}
      </div>

      {(() => {
        let heading = '';
        let subtext = '';

        if (isProductPage) {
          heading = `Welcome${firstName ? `, ${firstName} !` : '!'}`;
          subtext = 'your account has been created! Browse some of our recent additions.';
        } else if (isPlanPage) {
          heading = 'Ready to start borrowing?';
          subtext = "Choose a plan, sign up and place your first order today - it'll only take a few minutes!";
        } else if (isToyPlanPage) {
          heading = 'Wait! Upgrade to a 3 month';
          subtext = 'plan and save 5%?';
        } else {
          heading = 'Sign up & checkout';
          subtext = 'Create your account and checkout securely!';
        }

        return (
          <>
            <h1 className={`w-full text-[28px] md:text-[44px] leading-[140%] font-normal text-center text-[#3a0e7b] mt-4  max-w-[720px] h-[62px] ${!isToyPlanPage ? 'font-[Maax-Mono]' : ''}`}>
              {heading}
            </h1>
            <p className={`text-center text-[#3a0e7b] m-2 pb-8 mt-4 ${isToyPlanPage ? 'text-[28px] md:text-[44px] font-[Maax]' : 'text-base font-[Maax]'}`}>
              {subtext}
            </p>
          </>
        );
      })()}


      <div className="w-[55px] h-[55px] bg-[#6FE2D2] absolute bottom-[-27.5px] left-1/2 transform -translate-x-1/2 rotate-45 z-10"></div>


    </div>
  );

};


export default Header;
