import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaRegHeart, FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import { GoArrowRight, GoArrowLeft } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import RightPopup from "../Component/RightPopup";
import { useDispatch } from "react-redux";
import { addToBag } from "../Redux/bagSlice";
import { removeFromBag } from "../Redux/bagSlice";

const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [ageGroup, setAgeGroup] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(49);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [popupProduct, setPopupProduct] = useState(null);


  const fetchProducts = async (page = 1, age = "") => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${baseUrl}/guest/filter/productFilter?orderBy=most_popular_score&per_page=24&sortedBy=DESC&page=${page}&isDistributor=0`
      );
      let items = response.data?.data || [];

      if (age) {
        const parseAgeRange = (rangeStr) => {
          const match = rangeStr.match(/(\d+)\s*-\s*(\d+)/);
          if (!match) return null;
          return [parseInt(match[1], 10), parseInt(match[2], 10)];
        };

        const range = parseAgeRange(age);
        if (range) {
          const [minAge, maxAge] = range;
          items = items.filter(
            (product) =>
              typeof product.recommended_age === "number" &&
              product.recommended_age >= minAge &&
              product.recommended_age <= maxAge
          );
        }
        console.log("Filtering for:", age, "parsed range:", range);
      }

      setProducts(items);
      setTotalPages(response.data?.meta?.last_page || 49);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchProducts(page, ageGroup);
    }, 200);

    return () => clearTimeout(delay);
  }, [page, ageGroup]);


  const ageGroups = {
    "0 - 3 months": ["0 - 3 months"],
    "3 - 6 months": ["3 - 6 months"],
    "6 - 9 months": ["6 - 9 months"],
    "9 - 12 months": ["9 - 12 months"],
    "12 - 16 months": ["12 - 16 months"],
    "16 - 18 months": ["16 - 18 months"],
    "18 - 24 months": ["18 - 24 months"],
    "2 - 3 years": ["2 - 3 years"],
    "3 - 5 years": ["3 - 5 years"],
    "5 - 8 years": ["5 - 8 years"]
  };
  const handlePrevPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  const ProductSkeleton = () => (
    <div className="relative bg-white p-4 animate-pulse">
      <div className="w-full h-40 bg-gray-200 mb-3 rounded" />
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-2" />
      <div className="h-3 bg-gray-200 rounded w-2/3 mb-4" />
      <div className="h-9 bg-gray-300 rounded w-full" />
    </div>
  );
  const dispatch = useDispatch();
  const handleAddClick = (product) => {
    setPopupProduct(product);
    dispatch(addToBag(product));
  };

  const handleClosePopup = () => {
    setPopupProduct(null);
  };

  return (
    <div className="p-4 px-6 py-10 max-w-[1440px] mx-auto ">
      <h1 className="flex flex-wrap text-center justify-center text-2xl  text-[#3a0e7b] mb-4 items-center font-[Maax-Mono]">
        Browse by age group
      </h1>
      <div className="mb-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {Object.keys(ageGroups).map((age, index) => (
            <button
              key={index}
              className={`text-lg font-bold font-[maax] px-4 py-2 h-20 w-full transition cursor-pointer
              ${age === ageGroup
                  ? "bg-[#3a0e7b] text-white"
                  : "bg-[#6FE2D2] text-[#3a0e7b]"
                }`}
              onClick={() => setAgeGroup(age)}
            >
              {age}
            </button>

          ))}
        </div>
      </div>
      <h1 className=" flex flex-wrap justify-around text-2xl  text-[#3a0e7b] mb-4 items-center md:hidden font-[Maax-Mono]">
        Recently Added
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading ? (
          [...Array(6)].map((_, index) => <ProductSkeleton key={index} />)
        ) : products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="relative bg-white  p-4">
              {product?.is_new && (
                <div className="absolute top-0 left-0">
                  <div className="bg-purple-700 text-white text-xs px-2 py-1 rotate-45 origin-top-left translate-x-[-20%] translate-y-[-60%] w-16 text-center font-semibold">
                    New
                  </div>
                </div>
              )}
              <button className="absolute top-6 right-5 text-gray-700  text-xl cursor-pointer hover:text-red-500 ">
                <FaRegHeart />
              </button>

              <img
                src={product.assets?.[0]?.url || "https://via.placeholder.com/150"}
                alt={product.name}
                className="w-full h-40 object-contain mb-3 cursor-pointer"
                onClick={() => navigate(`/product/${product.slug}`)}
              />

              <h3 className="text-sm font-bold text-[#3a0e7b] min-h-[3rem] truncate whitespace-nowrap overflow-hidden max-w-full" title={product.name}>{product.name}</h3>

              <div className="flex items-center text-yellow-500 text-sm mb-1">
                {Array.from({ length: 5 }, (_, i) => {
                  const rating = product.product_variants?.[0]?.aggregate_rating || 0;
                  if (rating >= i + 1) {
                    return <FaStar key={i} />;
                  } else if (rating > i && rating < i + 1) {
                    return <FaStarHalfAlt key={i} />;
                  } else {
                    return <FaRegStar key={i} />;
                  }
                })}
                <span className="text-gray-500 text-xs ml-1">
                  ({product.product_variants?.[0]?.total_reviews || 0})
                </span>
              </div>

              <p className="text-sm text-gray-700 mb-2 flex items-center">
                <span className="inline-block w-4 h-4 bg-[#3a0e7b] text-xs font-bold rounded-full text-center text-white leading-4">
                  W
                </span>
                <span className="ms-2">{product.tokens} Tokens</span>
              </p>

              <button
                onClick={() => handleAddClick(product)}
                className="relative overflow-hidden group mt-2 w-full border-2 border-[#3a0e7b] text-[#3a0e7b] py-1 text-sm font-semibold cursor-pointer"
              >
                <span className="relative z-10 group-hover:text-white transition duration-300">ADD</span>
                <span className="absolute inset-0 bg-[#3a0e7b] w-0 group-hover:w-full transition-all duration-300 ease-out z-0"></span>
              </button>

            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">No products found.</p>
        )}
      </div>

      <div className="flex justify-between items-center mt-8 flex-wrap gap-2 text-sm sm:text-xs">
        <div className="flex items-center">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className={`p-1 sm:p-2 rounded-full border ${page === 1
              ? "text-white border-[#3a0e7b] bg-[#3a0e7b] cursor-not-allowed"
              : "text-white border-[#3a0e7b] bg-[#3a0e7b]"
              }`}
          >
            <GoArrowLeft />
          </button>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {[...Array(totalPages)].map((_, index) => {
            const pageNum = index + 1;
            const isCurrent = pageNum === page;
            const shouldShow =
              pageNum === 1 ||
              pageNum === totalPages ||
              (pageNum >= page - 1 && pageNum <= page + 1);

            const showLeftDots = pageNum === 2 && page > 4;
            const showRightDots = pageNum === totalPages - 1 && page < totalPages - 3;

            if (showLeftDots || showRightDots) {
              return (
                <span key={pageNum} className="px-2 text-gray-500">
                  ...
                </span>
              );
            }

            if (!shouldShow) return null;
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={`w-6 h-6 sm:w-8 sm:h-8 text-xs sm:text-sm font-medium rounded ${isCurrent
                  ? "bg-[#3a0e7b] text-white"
                  : "text-[#3a0e7b] hover:bg-[#3a0e7b] hover:text-white"
                  }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <div className="flex items-center">
          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className={`p-1 sm:p-2 rounded-full border ${page === totalPages
              ? "text-white border-[#3a0e7b] bg-[#3a0e7b] cursor-not-allowed"
              : "text-white border-[#3a0e7b] bg-[#3a0e7b]"
              }`}
          >
            <GoArrowRight />
          </button>
        </div>
      </div>
      {popupProduct && (
        <RightPopup product={popupProduct} onClose={handleClosePopup} />
      )}
    </div>
  );
};

export default ProductPage;

