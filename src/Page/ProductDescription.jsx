import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowRight, FaArrowLeft, FaDotCircle, FaRegHeart, FaStar } from "react-icons/fa";
import { IoArrowUpSharp } from "react-icons/io5";
import { RiCloseLargeFill } from "react-icons/ri";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Thumbs } from 'swiper/modules';
import ProductHeader from '../Component/ProductHeader';
import ProductFooter from '../Component/ProductFooter';
import RightPopup from "../Component/RightPopup";
import { useDispatch } from "react-redux";
import { addToBag } from "../Redux/bagSlice";


const ProductDescription = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDetails, setShowDetails] = useState(true);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const { slug } = useParams();
  const [showReviews, setShowReviews] = useState(false);
  const [popupProduct, setPopupProduct] = useState(null);
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);


  useEffect(() => {
    const fetchToy = async () => {
      try {
        const response = await axios.get(
          `https://staging.api.whirli.com/api/guest/products/${slug}?with=productVariants%3Broute%3Bassets.transforms`
        );
        setProduct(response.data.data);
      } catch (error) {
        console.error('Error fetching toy data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchToy();
  }, [slug]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (!product) return <div className="p-6 text-center">Toy not found.</div>;

  const featuresArray = Array.isArray(product.features)
    ? product.features
    : typeof product.features === 'string'
      ? product.features.split(',').map(f => f.trim())
      : [];

  const assets = product.assets || [];

  const variant = product.product_variants?.[0];
  const avgRating = parseFloat(variant?.aggregate_rating || 0);
  const totalReviews = variant?.total_reviews || 0;

  const ratingBreakdown = [
    { stars: 5, percent: 50 },
    { stars: 4, percent: 30 },
    { stars: 3, percent: 10 },
    { stars: 2, percent: 5 },
    { stars: 1, percent: 5 },
  ];
  if (!variant) return null;

  const handleAddClick = (product) => {
    setPopupProduct(product);
    dispatch(addToBag(product));
  };

  const handleClosePopup = () => {
    setPopupProduct(null);
  };

  return (
    <>
      <ProductHeader />

      <div className="w-full max-w-[1300px] mx-auto px-6 md:px-15 py-14 text-[#3a0e7b] font-[Maax-Mono]">
        <div className="mb-4">
          <Link to="/products" className="flex items-center gap-2 text-base font-normal font-[Maax-Mono]">
            <FaArrowLeft /> BACK
          </Link>
        </div>

        <div className="w-full max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start mb-10">
          <div className="w-full h-full max-w-[409px] max-h-[409px] item-start">
            <Swiper
              spaceBetween={10}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[Thumbs]}
              className=" mb-4"
            >
              {assets.map((asset, index) => {
                const imageUrl = asset.transforms?.find(t => t.size === '800_800')?.url || asset.url;
                return (
                  <SwiperSlide key={index}>
                    <img
                      src={imageUrl}
                      alt={`Product ${index + 1}`}
                      className=" max-h-[409px] object-cover"
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>

            <div className="w-full flex justify-center mt-4">
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={assets.length}
                freeMode
                watchSlidesProgress
                modules={[Thumbs]}
                className="!w-auto h-12 flex items-center"
              >
                {assets.map((_, index) => (
                  <SwiperSlide key={index} className="!w-auto !h-auto flex justify-center items-center">
                    <div
                      className="w-2.5 h-2.5 bg-[#ccc] rounded-full cursor-pointer hover:bg-[#3a0e7b] transition"
                      title={`Image ${index + 1}`}
                    ></div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className="w-full">
            <h1 className="text-[#3a0e7b] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-[Maax-Mono] font-normal leading-snug mb-4 break-words">
              {product.name}
              <span className="inline-flex items-center justify-center w-9 h-9 ml-2 border-[1.5px] border-[#b9afc7] rounded-full">
                <FaRegHeart className="text-[#3a0e7b] text-sm w-5 h-5" />
              </span>
            </h1>

            <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-end mb-4 md:mr-64">
              <div className="text-sm sm:text-base md:text-[15px] font-bold text-[#3a0e7b] leading-tight font-[Maax]">
                <div className="flex items-center gap-2 mb-1">
                  <FaDotCircle className="w-4 h-4 mt-[2px]" />
                  {product.tokens || 30} Tokens
                </div>
                <div className="ml-6">
                  From <span className="font-bold">£10.79</span> per month on an
                </div>
                <div className="ml-6">Annual Toy Sack plan</div>
              </div>
              <>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowModal(true);
                  }}
                  className="text-xs font-bold text-[#3a0e7b] underline mt-3 sm:mt-0 sm:ml-4 ml-6"
                >
                  How?
                </a>

                {showModal && (
                  <div className="fixed inset-0 bg-[#0000004D]/70 z-50 flex justify-center items-center">
                    <div className="bg-white max-w-[1200px] w-full max-h-[600px] h-full overflow-auto scrollbar-hide mx-4 p-8  relative text-center">
                      <button
                        className="absolute top-2 right-4 text-2xl font-normal text-[#3a0e7b] cursor-pointer"
                        onClick={() => setShowModal(false)}
                      >
                       <RiCloseLargeFill />
                      </button>

                      <h2 className="text-[24px] font-normal font-[Maax-Mono] text-[#3a0e7b] mb-4">Best value when you swap</h2>
                      <p className="text-base mb-4 text-center text-[#4d4d4d] font-[Maax]">
                        As a Whirli subscriber, you’ll always get better value for money when you borrow and
                        swap versus buying at retail prices from traditional retailers.
                      </p>
                      <p className="text-base mb-4 text-center text-[#4d4d4d] font-[Maax]">
                        You choose exactly what to borrow (as long as the Whirli toys in your home do not
                        exceed your plan’s token allowance) and swap them for something else as soon as they
                        are no longer wanted.
                      </p>
                      <ul className="text-base mb-6 text-center text-[#4d4d4d] font-[Maax]">
                        <li>Toy Sack plan = 80 tokens/£80 worth of items</li>
                        <li>Toy Box plan = 120 tokens/£120 worth of items</li>
                        <li>Toy Trunk plan = 160 tokens/£160 worth of items</li>
                        <li>Toy Chest plan = 240 tokens/£240 worth of items</li>
                      </ul>

                      <button
                        onClick={() => setShowModal(false)}
                        className="text-[#3a0e7b] text-sm font-normal underline cursor-pointer"
                      >
                        CANCEL
                      </button>
                    </div>
                  </div>
                )}
              </>
            </div>

            <ul className="space-y-2 text-sm sm:text-base text-[#3a0e7b] font-medium font-[Maax]">
              {featuresArray.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 leading-snug">
                  <div className="pt-[2px]">
                    <FaArrowRight className="w-3 h-3 min-w-[12px] text-[#3a0e7b]" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button onClick={() => handleAddClick(product)} className="w-full max-w-[392px] h-[47px] mx-auto bg-[#3a0e7b] hover:bg-gray-50 flex justify-center text-white hover:text-[#3a0e7b] font-normal py-3 tracking-wide mb-6 cursor-pointer">
          ADD
        </button>

        <div className="mb-6">
          <div
            className="bg-gray-50 py-4 px-2 flex justify-between items-center cursor-pointer"
            onClick={() => setShowDetails(!showDetails)}
          >
            <span className="uppercase text-sm font-normal tracking-wide">Product Description</span>
            <IoArrowUpSharp
              className={`text-xl transform transition-transform duration-300 ${showDetails ? 'rotate-0' : 'rotate-180'}`}
            />
          </div>

          {showDetails && (
            <div className="max-h-[465px] overflow-auto scrollbar-hide grid grid-cols-1 md:grid-cols-2 gap-16 px-2 pb-4">
              <div className="pt-3">
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="mb-6 text-base leading-tight text-gray-600 font-medium font-[Maax]">
                  {product.description}
                </p>
              </div>

              <div className="pt-3">
                <div className="w-full max-w-[420px] text-left sm:ml-10">
                  <h2 className="text-[20px] md:text-2xl font-bold font-[Maax-Mono] text-[#3a0e7b] mb-4">
                    Product information
                  </h2>
                  <div className="grid grid-cols-[auto_1fr] sm:grid-cols-2 gap-y-2 text-sm text-left text-[#4B4B4B] font-[Maax]">
                    <div className="font-semibold">Manufacturer minimum age:</div>
                    <div>{product.minimum_age ? `${product.minimum_age} year+` : "1 year+"}</div>

                    <div className="font-semibold">Whirli recommended age:</div>
                    <div>{product.recommended_age || "N/A"} months</div>

                    <div className="font-semibold">Whirli SKU REF code:</div>
                    <div>{product.sku_ref || "HUG85JU"}</div>

                    <div className="font-semibold">Manufacturer:</div>
                    <div>{product.manufacturer || "Hasbro"}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className=" pt-3">
          <div
            className="bg-gray-50 py-4 px-2 flex justify-between items-center cursor-pointer"
            onClick={() => setShowReviews(!showReviews)}
          >
            <span className="uppercase text-sm font-normal tracking-wide">Reviews & Ratings</span>
            <IoArrowUpSharp
              className={`text-xl transform transition-transform duration-300 ${showReviews ? 'rotate-0' : 'rotate-180'}`}
            />
          </div>

          {showReviews && (
            <div className="max-h-[465px] overflow-auto scrollbar-hide px-2 pt-4">
              <h2 className="text-[#3a0e7b] text-xl sm:text-2xl md:text-3xl font-[Maax-Mono] font-normal mb-2">
                Customer reviews for {product.name}
              </h2>
              <div className="text-gray-600 text-sm mb-4 flex items-center gap-2">

                <div className="flex text-[#f4e131]">
                  {[...Array(Math.floor(avgRating))].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  {avgRating % 1 !== 0 && <FaStar className="text-gray-300" />}
                </div>

                <span className="font-semibold text-[#3a0e7b]">{avgRating.toFixed(2)} out of 5</span>
                <div className="w-5 h-5 rounded-full bg-[#3a0e7b] text-white text-xs flex items-center justify-center cursor-pointer">
                  i
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-4">{totalReviews} total reviews</p>

              {ratingBreakdown.map((ratingItem, index) => (
                <div key={index} className="flex items-center gap-2 mb-2">
                  <div className="w-16 text-sm text-gray-700">{ratingItem.stars} stars</div>
                  <div className="flex-1 bg-gray-300 h-3 ">
                    <div
                      className="bg-[#f4e131] h-3 "
                      style={{ width: `${ratingItem.percent}%` }}
                    />
                  </div>
                  <div className="w-10 text-sm text-gray-700 text-right">{ratingItem.percent}%</div>
                </div>
              ))}
            </div>
          )}
        </div>
        {popupProduct && (
          <RightPopup product={popupProduct} onClose={handleClosePopup} />
        )}
      </div>

      <ProductFooter className="pt-3" />
    </>
  );
};

export default ProductDescription;
