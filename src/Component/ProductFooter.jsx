import React, { useState } from 'react';
import Logo2 from '../assets/logo2.jpg'; 
import applepay from "../assets/applepay.png"
import gpay from "../assets/gpay.png"
import visa from "../assets/visa.png"
import master from "../assets/mastercard.png"
import discover from "../assets/discover.png"
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const FooterSection = ({ title, items }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white md:border-none">
      <button
        className="w-full flex items-center justify-between md:block text-left text-[#67EAE0] font-normal text-sm py-3 md:py-0"
        onClick={() => setOpen(!open)}
      >
        {title}
        <span className="md:hidden">{open ? <FiChevronUp /> : <FiChevronDown />}</span>
      </button>
      <ul className={` space-y-2 text-white text-sm ${open ? "block" : "hidden"} md:block mt-3`}>
        {items.map((item, index) => (
          <li key={index} className="cursor-pointer hover:underline">{item}</li>
        ))}
      </ul>
    </div>
  );
};

const ProductFooter = () => {
  return (
    <>
      <section className="bg-[#6FE2D2] text-[#3a0e7b] py-10 px-4 md:px-20 mt-11">
        <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 font-[Maax-Mono]">
          <h2 className="text-base md:text-2xl font-[Maax-Mono] font-normal">
            Start playing the Whirli way.
          </h2>

          <div className="w-full max-w-[392px] h-[47px] flex flex-col items-center gap-2">
            <button className="w-full bg-[#3a0e7b] text-white px-6 py-3 text-xs font-semibold tracking-widest hover:opacity-90 transition-all">
              GET STARTED
            </button>
            <p className="text-xs font-[Maax]">
              Already a member?{' '}
              <a href="#" className="underline">Log in</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#3a0e7b] text-white pt-10 px-8 md:px-20 pb-6 font-[Maax] ">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-52">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <img src={Logo2} alt="Whirli Logo" className="w-28 mb-6" />
              
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
              <FooterSection
                title="USE WHIRLI"
                items={["Browse toys", "Pricing", "Gifting"]}
              />
              <FooterSection
                title="ABOUT US"
                items={["How it works", "Reviews", "Blog"]}
              />
              <FooterSection
                title="SUPPORT"
                items={["Contact us", "Frequently Asked Questions", "Returns and Refund Policy", "Careers"]}
              />
              <FooterSection
                title="LEGAL"
                items={["Privacy and Cookie Policy", "Website Terms of Use"]}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div className="flex gap-6 text-xl ">
              <FaFacebookF className="cursor-pointer hover:text-blue-600" />
              <FaInstagram className="cursor-pointer hover:text-pink-500" />
              <FaTwitter className="cursor-pointer hover:text-sky-500" />
            </div>
            <div className="flex gap-2 justify-center">
              <img src={visa} alt="Visa" className="h-6" />
              <img src={master} alt="MasterCard" className="h-6" />
              <img src={discover} alt="Discover" className="h-6" />
              <img src={gpay} alt="Google Pay" className="h-6" />
              <img src={applepay} alt="Apple Pay" className="h-6" />
            </div>
            <p className="text-xs">© 2024 Whirli. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ProductFooter;
