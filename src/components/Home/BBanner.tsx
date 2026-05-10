import React from "react";
import { LiaShippingFastSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";
import { RiSecurePaymentFill } from "react-icons/ri";
import { MdOutlineVerified } from "react-icons/md";

const features = [
  {
    icon: <LiaShippingFastSolid className="text-[#00B207] w-10 h-8" />,
    title: "Free Shipping",
    desc: "Free shipping on all your orders",
  },
  {
    icon: <BiSupport className="text-[#00B207] w-10 h-8" />,
    title: "Customer Support 24/7",
    desc: "Instant access to Support",
  },
  {
    icon: <RiSecurePaymentFill className="text-[#00B207] w-10 h-8" />,
    title: "100% Secure Payment",
    desc: "We ensure your money is safe",
  },
  {
    icon: <MdOutlineVerified className="text-[#00B207] w-10 h-8" />,
    title: "Money-Back Guarantee",
    desc: "30 Days Money-Back Guarantee",
  },
];

const BBanner = () => {
  return (
    <div className="pl-3 pr-3 sm:pl-[100px] sm:pr-[100px] md:pl-[100px] md:pr-[100px] xl:pl-[100px] xl:pr-[100px] font-poppins mt-6">
      <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(0,38,3,0.08)] p-5 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-3 py-2 ${
              i < features.length - 1 ? "md:border-r md:border-[#F0F0F0]" : ""
            }`}
          >
            <div className="flex-shrink-0">{f.icon}</div>
            <div>
              <h5 className="font-semibold text-[14px] leading-[20px] text-[#1A1A1A]">{f.title}</h5>
              <p className="text-[13px] text-[#999999] leading-5 font-normal">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BBanner;