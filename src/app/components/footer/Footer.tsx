import React from "react";
import Image from "next/image";
import Link from "next/link";
import icon from "../../../../public/bima99-logo.jpg";

const footerData = {
  services: [
    { label: "Auto Insurance", href: "/services/auto-insurance" },
    { label: "Home Insurance", href: "/services/home-insurance" },
    { label: "Life Insurance", href: "/services/life-insurance" },
    { label: "Health Insurance", href: "/services/health-insurance" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  support: [
    { label: "Help Center", href: "/support/help-center" },
    { label: "Claims", href: "/support/claims" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-0">
        {/* Logo & License Info */}
        <div className="flex-1 md:max-w-xs">
          <div className="mb-4">
            <Image src={icon} alt="Bima99 Logo" width={50} height={35} />
          </div>
          <p className="text-sm text-gray-600 mb-1">
            IMF Number: IMF08300120250762 (Valid Till: 2028)
          </p>
          <p className="text-sm text-gray-600 mb-1">Pan Number: ACFFA7530E</p>
          <p className="text-sm text-gray-600 mb-1">
            GSTIN Number: 19ACFFA7530E1ZJ
          </p>
        </div>

        {/* Links Section */}
        <div className="flex-2 flex flex-wrap justify-between gap-6 md:gap-10">
          {/* Services */}
          <div className="min-w-[120px]">
            <h4 className="text-lg font-bold text-gray-900 mb-3">Services</h4>
            <ul className="space-y-2">
              {footerData.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-600 hover:text-orange-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="min-w-[120px]">
            <h4 className="text-lg font-bold text-gray-900 mb-3">Company</h4>
            <ul className="space-y-2">
              {footerData.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-600 hover:text-orange-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="min-w-[120px]">
            <h4 className="text-lg font-bold text-gray-900 mb-3">Support</h4>
            <ul className="space-y-2">
              {footerData.support.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-600 hover:text-orange-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="mt-10 border-t border-gray-200 pt-4 text-center">
        <p className="text-sm text-gray-500">
          © 2025 Bima99. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
