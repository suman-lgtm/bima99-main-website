"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import img1 from "../../../../public/Icon/General insurance/BajajAllianz.jpeg";
import img2 from "../../../../public/Icon/General insurance/Gigit-I.jpeg";
import img3 from "../../../../public/Icon/General insurance/ICICI-Lombard.jpeg";
import img4 from "../../../../public/Icon/General insurance/Magma-HDI-GI.jpeg";
import img5 from "../../../../public/Icon/General insurance/Oriental-I.jpeg";
import img6 from "../../../../public/Icon/General insurance/SBI-GI.jpeg";
import img7 from "../../../../public/Icon/General insurance/Shriram-GI.jpeg";
import img8 from "../../../../public/Icon/General insurance/TATA-Aig-I.jpeg";
import img9 from "../../../../public/Icon/General insurance/United-India-Insurance.jpeg";
import img10 from "../../../../public/Icon/General insurance/Zurich-Kotak-GI.jpeg";

const partners = [
  { name: "Bajaj Allianz", logo: img1 },
  { name: "Digit", logo: img2 },
  { name: "ICICI", logo: img3 },
  { name: "Magma HDI", logo: img4 },
  { name: "Oriental Insurance", logo: img5 },
  { name: "SBI", logo: img6 },
  { name: "Shriram", logo: img7 },
  { name: "TATA Aig", logo: img8 },
  { name: "United India Insurance", logo: img9 },
  { name: "Zurich Kotak", logo: img10 },
];

const GeneralInsurance = () => {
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

export default GeneralInsurance;
