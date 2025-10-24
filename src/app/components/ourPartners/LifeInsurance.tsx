"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import img1 from "../../../../public/Icon/Life Insurance/Aditya-Birla-Capital-LI.jpeg";
import img2 from "../../../../public/Icon/Life Insurance/Axis-Max-LI.jpeg";
import img3 from "../../../../public/Icon/Life Insurance/Bandhan-Life.jpeg";
import img4 from "../../../../public/Icon/Life Insurance/Digit-Life-Insurance.jpeg";
import img5 from "../../../../public/Icon/Life Insurance/ICICI-Prudential-LI.jpeg";
import img6 from "../../../../public/Icon/Life Insurance/SBI-Life.jpeg";

const partners = [
  { name: "Aditya Birla ", logo: img1 },
  { name: "Axis ", logo: img2 },
  { name: "Bandhan ", logo: img3 },
  { name: "Digit", logo: img4 },
  { name: "ICICI ", logo: img5 },
  { name: "SBI ", logo: img6 },
];

const LifeInsurance = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<GSAPTimeline | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Duplicate content for seamless loop
    const content = container.innerHTML;
    container.innerHTML += content;

    const totalWidth = container.scrollWidth / 2;

    // Create GSAP timeline
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(container, {
      x: -totalWidth,
      duration: 10, // adjust speed
      ease: "linear",
    });
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    tlRef.current?.pause();
  };

  const handleMouseLeave = () => {
    tlRef.current?.resume();
  };

  return (
    <section className="relative py-24 from-blue-50 via-blue-100 to-blue-50 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-4">
          Our Life Insurance Partners
        </h2>
        <p className="text-lg text-gray-500 max-w-3xl mx-auto">
          We collaborate with India’s top life insurance providers to help you
          secure your family’s future with trusted coverage and peace of mind.
        </p>
      </div>

      {/* Auto-scrolling wrapper */}
      <div
        className="overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={containerRef} className="flex gap-10 w-max">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 rounded-lg bg-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={90}
                className="object-contain mb-2"
              />
              <span className="text-orange-600 font-semibold">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifeInsurance;
