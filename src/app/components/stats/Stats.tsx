"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 25, label: "Years Experience", suffix: "+" },
  { value: 50000, label: "Happy Customers", suffix: "+" },
  { value: 98, label: "Customer Satisfaction", suffix: "%" },
  { value: 24, label: "Support Available", suffix: "/7" },
];

const Stats = () => {
  const numberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    numberRefs.current.forEach((el, index) => {
      if (!el) return;

      const obj = { val: 0 };

      gsap.to(obj, {
        val: stats[index].value,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        onUpdate: () => {
          if (!el) return;
          el.innerText = `${Math.floor(obj.val)}${stats[index].suffix}`;
        },
      });
    });
  }, []);

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Track Record
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
                className="inline-block text-4xl sm:text-5xl md:text-6xl font-bold text-orange-600 mb-2 transform transition-transform duration-300 group-hover:scale-110"
              >
                0
              </div>
              <div className="text-base sm:text-lg md:text-lg text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
