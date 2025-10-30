"use client";

import { ShieldCheck, Users, Target, HeartHandshake } from "lucide-react";
import Stats from "../components/stats/Stats";

const AboutPage = () => {
  return (
    <section className="bg-gray-50 min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">About Bima99</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            At <span className="font-semibold text-primary">Bima99</span>, we
            believe that insurance is more than a policy — it’s a promise of
            protection, trust, and peace of mind. For over two decades, we’ve
            helped thousands of individuals, families, and businesses secure
            their futures with the right coverage.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-primary">
              Our Journey
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded with a vision to make insurance simple and accessible,
              Bima99 has grown into one of India’s trusted insurance partners.
              Our team of dedicated professionals works closely with leading
              insurance providers to bring you comprehensive and affordable
              plans tailored to your needs.
            </p>
            <p className="text-gray-700 leading-relaxed">
              From life and health insurance to vehicle and corporate coverage,
              we’re committed to helping our clients make confident decisions
              about their financial protection.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
            <h3 className="text-xl font-semibold mb-6 text-primary">
              Why Choose Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                <span>Trusted by 50,000+ satisfied customers nationwide.</span>
              </li>
              <li className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-primary shrink-0" />
                <span>
                  Experienced advisors offering personalized guidance.
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Target className="w-6 h-6 text-primary shrink-0" />
                <span>Tailored insurance solutions for every life stage.</span>
              </li>
              <li className="flex items-start space-x-3">
                <HeartHandshake className="w-6 h-6 text-primary shrink-0" />
                <span>
                  Commitment to transparency, integrity, and service excellence.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="bg-white shadow-md rounded-2xl p-10 border border-gray-200 text-center mb-16">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            Our Mission
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
            To empower individuals and organizations with the confidence to face
            the future — by providing reliable, affordable, and transparent
            insurance solutions that protect what matters most.
          </p>
        </div>

        <Stats />
      </div>
    </section>
  );
};

export default AboutPage;
