"use client";

import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import icon from "../../../../public/bima99-logo.jpg";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<GSAPTimeline | null>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  useEffect(() => {
    if (!mobileMenuRef.current) return;

    // Ensure initial hidden state
    gsap.set(mobileMenuRef.current, {
      x: "100%",
      autoAlpha: 0,
      display: "none",
    });

    // Timeline to slide in/out
    tlRef.current = gsap
      .timeline({ paused: true })
      .set(mobileMenuRef.current, { display: "block" }) // show container before animation
      .to(mobileMenuRef.current, {
        x: "0%",
        autoAlpha: 1,
        duration: 0.4,
        ease: "power2.out",
      });
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;

    if (isOpen) {
      tlRef.current.play();
    } else {
      // hide after reverse
      tlRef.current.reverse().eventCallback("onReverseComplete", () => {
        if (mobileMenuRef.current) {
          gsap.set(mobileMenuRef.current, { display: "none" });
        }
      });
    }
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Image
                src={icon}
                alt="Bima99 logo"
                width={40}
                height={40}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="group text-2xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 bg-clip-text text-transparent transition-all duration-500 hover:from-red-500 hover:via-orange-400 hover:to-orange-400">
              Bima99.in
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer"
            >
              Contact
            </Link>
            <Link
              href="/free-quote-form"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Free Quote
            </Link>
            <Link
              href="/attendance"
              className="text-foreground hover:text-primary transition-colors font-medium"
              target="_blank"
            >
              Attendance
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        ref={mobileMenuRef}
        className="md:hidden fixed top-16 right-0 w-64 h-screen bg-white/95 backdrop-blur-md shadow-2xl z-50  overflow-hidden border-l border-gray-200"
      >
        <div className="px-6 py-8 flex flex-col space-y-4">
          <Link href="/" legacyBehavior>
            <a
              onClick={() => setIsOpen(false)}
              className="w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-orange-50 transition-all"
            >
              Home
            </a>
          </Link>

          <Link href="/about" legacyBehavior>
            <a
              onClick={() => setIsOpen(false)}
              className="w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-orange-50 transition-all"
            >
              About
            </a>
          </Link>

          <button
            onClick={() => scrollToSection("quote-calculator")}
            className="w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-orange-50 transition-all"
          >
            Get Quote
          </button>
          <Link href="/contact" legacyBehavior>
            <a
              onClick={() => setIsOpen(false)}
              className="w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-orange-50 transition-all"
            >
              Contact
            </a>
          </Link>

          <Link
            href="/attendance"
            className="w-full text-left px-4 py-3 text-gray-800 font-medium rounded-lg hover:bg-orange-50 transition-all"
            target="_blank"
          >
            Attendance
          </Link>
          <button
            onClick={() => scrollToSection("quote-calculator")}
            className="w-full px-4 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors"
          >
            Free Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
