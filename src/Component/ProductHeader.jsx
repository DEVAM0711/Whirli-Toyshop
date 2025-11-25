import React, { useState, useEffect, useRef } from 'react';
import { FaHeart, FaLock, FaBars, FaSearch, FaUser, FaTimes } from 'react-icons/fa';
import { IoArrowDownSharp } from "react-icons/io5";
import { GiShoppingBag } from "react-icons/gi";
import Logo from '../assets/logo.png';
import RightPopup from '../Component/RightPopup'

export default function ProductHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [craftsMenuOpen, setCraftsMenuOpen] = useState(false);
  const [giftMenuOpen, setGiftMenuOpen] = useState(false);

  const aboutRef = useRef(null);
  const craftsRef = useRef(null);
  const giftRef = useRef(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        aboutRef.current && !aboutRef.current.contains(e.target) &&
        craftsRef.current && !craftsRef.current.contains(e.target) &&
        giftRef.current && !giftRef.current.contains(e.target)
      ) {
        setAboutMenuOpen(false);
        setCraftsMenuOpen(false);
        setGiftMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
    const [showPopup, setShowPopup] = useState(false);
  
    const handleTogglePopup = () => {
      setShowPopup(prev => !prev);
    };

  return (
    <header className="w-full bg-white  md:px-6 md:py-4 font-[Maax]">
      <div className="hidden md:flex w-full max-w-[1500px]  mx-auto items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <img src={Logo} alt="Whirli Logo" className="w-16 object-contain" />
          <nav className="flex items-center gap-6 text-[#3a0e7b] text-sm font-normal">
            <span className="cursor-pointer">TOYS</span>
            <span className="cursor-pointer">BABY EQUIPMENT</span>
            <span className="cursor-pointer">BUNDLES</span>
            <div className="relative" ref={craftsRef}>
              <span
                onClick={() => {
                  setCraftsMenuOpen(!craftsMenuOpen);
                  setAboutMenuOpen(false);
                  setGiftMenuOpen(false);
                }}
                className="cursor-pointer flex items-center gap-1"
              >
                CRAFTS <IoArrowDownSharp className={`${craftsMenuOpen ? 'rotate-180' : ''}`} />
              </span>
              {craftsMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-[#3a0e7b] text-white text-sm font-[Maax] p-4 z-20 shadow-lg space-y-2">
                  <div className="hover:underline cursor-pointer">ACTIVITY KITS</div>
                  <div className="hover:underline cursor-pointer">CREATIVE PLAY</div>
                  <div className="hover:underline cursor-pointer">ARTS & CRAFTS</div>
                </div>
              )}
            </div>

            {/* About Whirli Dropdown */}
            <div className="relative" ref={aboutRef}>
              <span
                onClick={() => {
                  setAboutMenuOpen(!aboutMenuOpen);
                  setCraftsMenuOpen(false);
                  setGiftMenuOpen(false);
                }}
                className="cursor-pointer flex items-center gap-1"
              >
                ABOUT WHIRLI <IoArrowDownSharp className={`${aboutMenuOpen ? 'rotate-180' : ''}`} />
              </span>
              {aboutMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-[#3a0e7b] text-white text-sm font-[Maax] p-4 z-20 shadow-lg space-y-3">
                  <div className="hover:underline cursor-pointer">HOW IT WORKS</div>
                  <div className="hover:underline cursor-pointer">PRICING</div>
                  <div className="hover:underline cursor-pointer">REVIEWS</div>
                  <div className="hover:underline cursor-pointer flex items-center gap-1">
                    PLAY NOW PAY LATER
                    <span className="bg-yellow-300 text-black text-xs px-1 rounded-sm -rotate-2">new</span>
                  </div>
                </div>
              )}
            </div>

            {/* Gift Dropdown */}
            <div className="relative" ref={giftRef}>
              <span
                onClick={() => {
                  setGiftMenuOpen(!giftMenuOpen);
                  setAboutMenuOpen(false);
                  setCraftsMenuOpen(false);
                }}
                className="cursor-pointer flex items-center gap-1"
              >
                GIFT <IoArrowDownSharp className={`${giftMenuOpen ? 'rotate-180' : ''}`} />
              </span>
              {giftMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-44 bg-[#3a0e7b] text-white text-sm font-[Maax] p-4 z-20 shadow-lg space-y-2">
                  <div className="hover:underline cursor-pointer">GIFT WHIRLI</div>
                  <div className="hover:underline cursor-pointer">REDEEM GIFT CARD</div>
                </div>
              )}
            </div>
            <span className="cursor-pointer">BLOG</span>
            <FaSearch className="bg-[#3a0e7b] text-white p-2 w-8 h-8  cursor-pointer" />
          </nav>
        </div>

        <div className="flex items-center gap-4 text-[#3a0e7b] text-sm font-normal">
          <span className="cursor-pointer">LOG IN</span>
          <button className="bg-[#3a0e7b] text-white px-6 py-2 cursor-pointer">SUBSCRIBE</button>
          <FaHeart className="w-6 h-6 rounded-full p-1.5 bg-[#3a0e7b] text-white cursor-pointer" />
          <FaLock
            className="w-6 h-6 rounded-full p-1.5 bg-[#3a0e7b] text-white cursor-pointer"
            onClick={() => setIsPopupOpen(true)}
          />
          {isPopupOpen && (
            <RightPopup
              onClose={() => setIsPopupOpen(false)}
              
            />
          )}

        </div>
      </div>

      <div className="md:hidden flex justify-around items-center py-3 px-2 text-[#3a0e7b] text-xs">
        <div className="flex flex-col items-center" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <>
              <FaTimes className="text-xl" />
              <span>Close</span>
            </>
          ) : (
            <>
              <FaBars className="text-xl" />
              <span>Menu</span>
            </>
          )}
        </div>

        <div className="flex flex-col items-center">
          <FaSearch className="text-xl" />
          <span>Search</span>
        </div>
        <div>
          <img src={Logo} alt="Whirli Logo" className="w-12 h-12 object-contain" />
        </div>
        <>
      <div className="flex flex-col items-center cursor-pointer" onClick={handleTogglePopup}>
        <GiShoppingBag className="text-xl" />
        <span>Bag</span>
      </div>

      {/* Conditionally render popup */}
      {showPopup && <RightPopup onClose={() => setShowPopup(false)} />}
    </>
        <div className="flex flex-col items-center">
          <FaUser className="text-xl" />
          <span>Login</span>
        </div>

      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#3a0e7b]  px-4 py-2 text-white font-[Maax] text-sm space-y-2 border-t">
          <span className="block">TOYS</span>
          <span className="block">BABY EQUIPMENT</span>
          <span className="block">BUNDLES</span>
          <span className="block">CRAFTS</span>
          <span className="block">ABOUT WHIRLI</span>
          <span className="block">HOW IT WORKS</span>
          <span className="block">PRICING</span>
          <span className="block">REVIEWS</span>
          <span className="block">PLAY NOW PAY LATER
          <span className="bg-yellow-300 text-black text-xs px-1 rounded-sm -rotate-2">new</span></span>
          <span className="block">GIFT</span>
          <span className="block">GIFT WHIRLI</span>
          <span className="block">REDEEM GIFT CARD</span>
          <span className="block">BLOG</span>
        </div>
      )}
    </header>
  );
}
