import React, { useState } from "react";
import { FaApple, FaFacebook, FaGoogle } from "react-icons/fa";
import gpay from "../assets/gpay.png";
import applepay from "../assets/applepay.png";
import Klarna from "../assets/Klarna.png";
import visa from "../assets/visa.png";
import mastercard from "../assets/mastercard.png";
import discover from "../assets/discover.png";
import diners from "../assets/diners.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { saveUserDetails } from "../Redux/userSlice"

const CreateAndPay = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    password: "",
    paymentMethod: "",
    signupMethod: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    postcode: "",
    terms: false,
  });

  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errors = {};
    const { firstName, email, password, paymentMethod, cardNumber, expiry, cvv, postcode, terms } = formData;

    if (!firstName.trim()) errors.firstName = "First name is required";
    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!email.includes("@")) {
      errors.email = "Email must include '@'";
    }
    if (!password.trim()) errors.password = "Password is required";
    if (!paymentMethod) errors.paymentMethod = "Please select a payment method.";
    if (!terms) errors.terms = "You must accept the terms.";

    if (paymentMethod === "card") {
      if (!/^\d{16}$/.test(cardNumber)) errors.cardNumber = "Card number must be 16 digits";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) errors.expiry = "Expiry date must be in MM/YY format";
      if (!/^\d{3}$/.test(cvv)) errors.cvv = "CVV must be 3 digits";
      if (!/^\d{5}$/.test(postcode)) errors.postcode = "Postcode must be 5 digits";
    }


    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const { firstName, email, password } = formData;
      dispatch(saveUserDetails({ firstName, email, password }));
      navigate("/products");
    }
  };

  const socialProviders = [
    { icon: <FaApple className="h-5 w-5" />, label: "SIGN UP WITH APPLE" },
    { icon: <FaFacebook className="h-5 w-5" />, label: "SIGN UP WITH FACEBOOK" },
    { icon: <FaGoogle className="h-5 w-5" />, label: "SIGN UP WITH GOOGLE" },
  ];

  const textInputs = [
    { name: "firstName", label: "First Name" },
    { name: "email", label: "Email" },
    { name: "password", label: "Password", type: "password" },
  ];

  const paymentMethods = [
    { value: "apple", label: "Pay with Apple Pay", icon: applepay },
    { value: "google", label: "Pay with Google Pay", icon: gpay },
    { value: "klarna", label: "Pay in 4 with Klarna", icon: Klarna },
  ];

  const renderTextField = ({ name, label, type = "text" }) => (
    <div key={name}>
      <label className="font-bold text-base capitalize text-[#3a0e7b]">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={label}
        value={formData[name]}
        onChange={handleInputChange}
        className={`w-full bg-white border-b px-4 py-3 text-sm placeholder-gray-400 focus:outline-none ${formErrors[name] ? "border-red-500" : "border-[#3a0e7b]"
          }`}
      />
      {formErrors[name] && <p className="text-red-500 text-xs mt-1">{formErrors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="text-[#3a0e7b] w-full md:max-w-[750px] mx-auto space-y-6">
      <h2 className="text-2xl font-[Maax-Mono] text-center lg:text-left">Create your account</h2>

      <div className="flex flex-col lg:flex-row gap-3 text-sm lg:text-[12px] font-[Maax-Mono]">
        {socialProviders.map(({ icon, label }) => (
          <button key={label} type="button" className="flex items-center justify-center gap-2 border border-[#3a0e7b]  py-3 w-full cursor-pointer">
            {icon} {label}
          </button>
        ))}
      </div>

      <div className="text-center text-sm text-gray-500 font-[Maax-Mono]">or</div>

      {!showForm ? (
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="w-full text-sm border border-[#3a0e7b] py-3 font-[maax] cursor-pointer"
        >
          SIGN UP WITH EMAIL
        </button>
      ) : (
        <div className="mt-6 text-base font-bold space-y-4 font-[Maax]">
          {textInputs.map(renderTextField)}
          <p className="text-xs text-gray-500">Password rule goes here ***</p>
        </div>
      )}

      <div className="space-y-3 text-base">
        {[1, 2].map((n) => (
          <label key={n} className="flex items-start gap-3">
            <input
              type="checkbox"
              name={`newsletter${n}`}
              defaultChecked={n === 1}
              className="w-4 h-4 md:w-6 md:h-6 accent-[#3a0e7b]"
            />
            <span className="font-[Maax] text-sm md:text-[16px]">
              {n === 1
                ? "Email me about my Whirli account*"
                : "Email me about discounts, offers, new toys, and information about Whirli"}
            </span>
          </label>
        ))}
        <p className="text-xs text-[#3a0e7b] font-[Maax]">
          *We only email you to help you get the best value out of Whirli.{" "}
          <a href="#" className="underline">Read our full privacy policy.</a>
        </p>
      </div>

      <h2 className="text-[26px] font-[Maax-Mono] text-center lg:text-left">Secure Payment</h2>

      <div className="flex items-center gap-2 flex-wrap">
        <input
          type="radio"
          name="paymentMethod"
          value="card"
          checked={formData.paymentMethod === "card"}
          onChange={handleInputChange}
          className="accent-[#3a0e7b] w-4 h-4 md:w-6 md:h-6"
        />
        <span className="font-bold text-xs sm:text-base font-[Maax]">Credit/debit card</span>
        <div className="flex gap-1 sm:gap-2 ml-auto mt-2 sm:mt-0">
          {[visa, mastercard, discover, diners].map((icon, i) => (
            <img key={i} src={icon} alt="icon" className="h-5" />
          ))}
        </div>
      </div>

      {formData.paymentMethod === "card" && (
        <>
          {renderTextField({ name: "cardNumber", label: "Card number" })}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {renderTextField({ name: "expiry", label: "Valid until" })}
            {renderTextField({ name: "cvv", label: "CVV" })}
          </div>
          {renderTextField({ name: "postcode", label: "Postcode" })}
        </>
      )}

      {paymentMethods.map(({ value, label, icon }) => (
        <label key={value} className="flex items-center gap-2 text-[16px] font-[400] font-[Maax]">
          <input
            type="radio"
            name="paymentMethod"
            value={value}
            checked={formData.paymentMethod === value}
            onChange={handleInputChange}
            className="accent-[#3a0e7b] w-4 h-4 md:w-6 md:h-6"
          />
          {label}
          <img src={icon} alt={value} className="ml-auto h-5" />
        </label>
      ))}

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          name="terms"
          checked={formData.terms}
          onChange={handleInputChange}
          className="w-4 h-4 md:w-6 md:h-6 accent-[#3a0e7b]"
        />
        <span className="text-[10px] md:text-[16px] font-normal  font-[Maax]">I accept all <a href="#" className="underline">Subscription Terms and Conditions </a>(required)</span>
      </label>
      {formErrors.terms && <p className="text-red-600 text-xs">{formErrors.terms}</p>}

      <button type="submit" className="w-full bg-[#3a0e7b] text-white py-3 font-[Maax-Mono] text-[18px] font-normal cursor-pointer">Create Account and Pay</button>
    </form>
  );
};

export default CreateAndPay;
