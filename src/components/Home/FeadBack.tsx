'use client'
import React, { useRef } from "react";
import FeadBackCart from "./FeadBackCart";
import { BsArrowRightCircleFill, BsArrowLeftCircleFill } from "react-icons/bs";

const testimonials = [
  {
    name: "Robert Fox",
    role: "Verified Customer",
    review: "I absolutely love the fresh produce here! Everything arrives perfectly packed and so fresh. The organic vegetables taste incredibly better than store-bought. Will definitely order again!",
    image: "/images/client1.png",
    rating: 5,
  },
  {
    name: "Dianne Russell",
    role: "Regular Customer",
    review: "Best online grocery experience I have had. The quality of the fruits is outstanding and the 30% sale was a great deal. Free shipping made it even better. Highly recommended!",
    image: "/images/hot2.png",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Verified Customer",
    review: "The meat products are incredibly fresh and well-packaged. Customer support was super helpful when I had a query. Great platform overall — my whole family loves ordering from here.",
    image: "/images/client2.png",
    rating: 4,
  },
  {
    name: "Michael Chen",
    role: "Regular Customer",
    review: "Fast delivery and everything was exactly as described. The seasonal offers are amazing value. I especially love the bread & bakery section — tastes like freshly baked!",
    image: "/images/hot4.png",
    rating: 5,
  },
  {
    name: "Amanda Torres",
    role: "Verified Customer",
    review: "Switched from my local supermarket to Eco Bazar and have not looked back. The 100% fresh fruits and the money-back guarantee gave me confidence to try them. Worth every penny!",
    image: "/images/hot3.png",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Regular Customer",
    review: "Exceptional quality and service! The summer sale saved me a lot. The website is easy to navigate and checkout was seamless. My go-to place for organic groceries now.",
    image: "/images/hot1.png",
    rating: 4,
  },
  {
    name: "Eleanor Pena",
    role: "Loyal Customer",
    review: "I have been ordering from Eco Bazar for 6 months and every order has been perfect. Fresh, organic, and healthy — exactly what my family needs. The newsletter deals are fantastic too!",
    image: "/images/client3.png",
    rating: 5,
  },
];

const FeadBack = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollTo = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      scrollContainerRef.current.scrollTo({
        left: direction === "right" ? currentScroll + scrollAmount : currentScroll - scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="pl-3 pr-3 sm:pl-[100px] sm:pr-[100px] md:pl-[100px] md:pr-[100px] xl:pl-[100px] xl:pr-[100px] pt-16 pb-16 bg-[#F7F7F7] font-poppins">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-[#00B207] text-[13px] font-semibold uppercase tracking-wider mb-1">Testimonials</p>
          <h2 className="text-[22px] xl:text-[32px] font-bold leading-tight text-[#1A1A1A]">
            What Our Customers Say
          </h2>
        </div>
        <div className="text-[32px] xl:text-[42px] flex gap-3">
          <button onClick={() => scrollTo("left")} aria-label="Scroll left">
            <BsArrowLeftCircleFill className="text-[#E6E6E6] hover:text-[#00B207] transition-all duration-300" />
          </button>
          <button onClick={() => scrollTo("right")} aria-label="Scroll right">
            <BsArrowRightCircleFill className="text-[#E6E6E6] hover:text-[#00B207] transition-all duration-300" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="overflow-x-auto flex space-x-4 py-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {testimonials.map((client, index) => (
          <FeadBackCart
            key={index}
            img={client.image}
            name={client.name}
            review={client.review}
            role={client.role}
            rating={client.rating}
          />
        ))}
      </div>
    </div>
  );
};

export default FeadBack;