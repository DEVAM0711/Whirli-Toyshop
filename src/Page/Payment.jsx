import React from "react";
import PlanSummary from "../Component/PlanSummary";
import CreateAndPay from "../Component/createpay";

const Payment = () => {
  return (
    <div className="bg-[#e0f1f5] min-h-screen w-full font-mono text-[#3a0e7b] flex justify-center items-center">
      <main className="w-full max-w-[1300px] px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
       
        <div className="  flex flex-col justify-between order-2 lg:order-1">
          <CreateAndPay />
        </div>

        <div className=" order-1 lg:order-2">
          <PlanSummary />
        </div>
      </main>
    </div>
  );
};

export default Payment;
