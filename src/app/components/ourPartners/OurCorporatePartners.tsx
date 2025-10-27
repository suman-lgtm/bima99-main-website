"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

// Import your partner logos
import img1 from "../../../../public/Icon/Corporate Partner/Anutri.jpg";
import img2 from "../../../../public/Icon/Corporate Partner/Chowman.jpg";
import img3 from "../../../../public/Icon/Corporate Partner/JMS.jpg";
import img4 from "../../../../public/Icon/Corporate Partner/Liyana.jpg";
import img5 from "../../../../public/Icon/Corporate Partner/mageba.jpg";

const partners = [
  { name: "Anutri Beach & Spa", logo: img1 },
  { name: "Chowman", logo: img2 },
  { name: "JSM Mining Pvt.", logo: img3 },
  { name: "Liyana Group", logo: img4 },
  { name: "Mageba", logo: img5 },
];

const OurCorporatePartners = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<GSAPTimeline | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Duplicate content for seamless loop
    const content = container.innerHTML;
    container.innerHTML += content;

    const totalWidth = container.scrollWidth / 2;

    // GSAP animation
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(container, {
      x: -totalWidth,
      duration: 25, // adjust scroll speed
      ease: "linear",
    });
    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  const handleMouseEnter = () => tlRef.current?.pause();
  const handleMouseLeave = () => tlRef.current?.resume();

  return (
    <section className="relative py-24 bg-gradient-to-b from-gray-50 to-blue-50 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
          Our Corporate Partners
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We are proud to collaborate with India’s leading corporate
          institutions who trust us to provide insurance and financial
          protection for their teams and employees across industries.
        </p>
      </div>

      {/* Scrolling logo section */}
      <div
        className="overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={containerRef} className="flex gap-10 w-max">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-2xl transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={90}
                className="object-contain mb-2"
              />
              <span className="text-blue-700 font-semibold text-center">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurCorporatePartners;
