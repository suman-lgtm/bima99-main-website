"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import img1 from "../../../../public/Icon/health insurance/Aditya-Birla-Capital-HI.jpeg";
import img2 from "../../../../public/Icon/health insurance/Care-Health-Insurance.jpeg";
import img3 from "../../../../public/Icon/health insurance/ICICI-Lombard.jpeg";
import img4 from "../../../../public/Icon/health insurance/Magma-HDI-GI.jpeg";
import img5 from "../../../../public/Icon/health insurance/Manipal-Cigna-HI.jpeg";
import img6 from "../../../../public/Icon/health insurance/Oriental-I.jpeg";
import img7 from "../../../../public/Icon/health insurance/SBI-GI.jpeg";
import img8 from "../../../../public/Icon/health insurance/Shriram-GI.jpeg";
import img9 from "../../../../public/Icon/health insurance/Star-Health-Insurance.jpeg";
import img10 from "../../../../public/Icon/health insurance/TATA-Aig-I.jpeg";
import img11 from "../../../../public/Icon/health insurance/United-India-Insurance.jpeg";
import img12 from "../../../../public/Icon/health insurance/Zurich-Kotak-GI.jpeg";

const partners = [
  { name: "Aditya Birla", logo: img1 },
  { name: "Care", logo: img2 },
  { name: "ICICI", logo: img3 },
  { name: "Magma HDI", logo: img4 },
  { name: "Manipal Cigna", logo: img5 },
  { name: "Oriental Insurance", logo: img6 },
  { name: "SBI ", logo: img7 },
  { name: "Shriram", logo: img8 },
  { name: "Star", logo: img9 },
  { name: "TATA AIG", logo: img10 },
  { name: "United India Insurance", logo: img11 },
  { name: "Zurich Kotak", logo: img12 },
];

const HealthInsurance = () => {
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
      duration: 20, // adjust speed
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

export default HealthInsurance;
