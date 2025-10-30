"use client";

import Image from "next/image";
import Link from "next/link";
import img2 from "../../../public/Icon/Corporate Partner/Anutri.jpg";

const newsData = [
  {
    id: 1,
    title: "Bima99 Launches New Health Insurance Plans",
    description:
      "We’ve introduced a range of affordable health insurance plans tailored for individuals and families, offering broader coverage and easy claim support.",
    image: img2,
    date: "October 20, 2025",
    link: "Anutri.jpg",
  },
  {
    id: 2,
    title: "Motor Insurance Renewal Simplified",
    description:
      "Bima99 now offers instant renewal options for motor insurance with no paperwork and exclusive online discounts.",
    image: img2,
    date: "October 10, 2025",
    link: "/news/motor-renewal",
  },
  {
    id: 3,
    title: "Life Insurance Awareness Week",
    description:
      "Join us in spreading awareness about the importance of life insurance and how it helps secure your family’s future.",
    image: img2,
    date: "September 28, 2025",
    link: "/news/life-awareness",
  },
];

const News = () => {
  return (
    <section className="bg-background py-16" id="news">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Latest News & Updates
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-3">
            Stay informed with the latest updates from Bima99 — new products,
            offers, and industry insights to help you make smarter insurance
            decisions.
          </p>
        </div>

        {/* News Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {newsData.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl border border-gray-200 transition-all duration-500 overflow-hidden"
            >
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <Link
                  href={item.link}
                  className="text-orange-600 font-medium hover:text-orange-700 transition-colors"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
