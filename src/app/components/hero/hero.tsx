"use client";

import Image from "next/image";
import heroImage from "../../../../public/hero-image.png";
import Link from "next/link";

const Hero = () => {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Fixed height: use full viewport height instead of static px */}
        <div className="relative w-full h-full min-h-[90vh]">
          <Image
            src={heroImage}
            alt="Happy family protected by insurance"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-teal-800/80 to-orange-900/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl text-white mx-auto sm:mx-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-center sm:text-left">
            Protect What Matters Most
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed text-center sm:text-left">
            Comprehensive insurance solutions tailored to your life. From auto
            to home, health to life insurance — we&apos;ve got you covered.
          </p>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 justify-center sm:justify-start">
            <Link href="/free-quote-form">
              <button
                className="px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white
                           bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700
                           rounded-xl shadow-lg hover:from-orange-600 hover:via-orange-700 hover:to-orange-800
                           transition-all duration-300 ease-in-out transform hover:scale-105 cursor-pointer
                           w-full sm:w-auto"
              >
                Get Free Quote
              </button>
            </Link>

            <button
              onClick={scrollToServices}
              className="relative inline-flex items-center justify-center
                         px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white
                         bg-teal-700/50 border border-white/30
                         rounded-xl shadow-md transition-all duration-300
                         hover:scale-105 hover:bg-gray-800/70 hover:shadow-lg
                         focus:outline-none focus:ring-4 focus:ring-gray-500/40
                         w-full sm:w-auto"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
