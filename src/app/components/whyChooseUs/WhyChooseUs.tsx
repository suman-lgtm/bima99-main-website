import { Award, TrendingDown, Headphones } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Expert Guidance",
    description:
      "Our licensed agents provide personalized advice to help you make informed decisions, ensuring you always choose the right policy.",
  },
  {
    icon: TrendingDown,
    title: "Competitive Rates",
    description:
      "We diligently compare options from top-rated insurers to offer you the best coverage at competitive, market-leading prices.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Receive round-the-clock customer support for claims processing, policy questions, and emergency assistance when you need it most.",
  },
];

const WhyChooseUs = () => {
  return (
    // Updated background to a soft light gray, making the cards stand out professionally
    <section className="py-24 bg-gray-50 text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Centered with deep blue accent */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 ">
            Why Partner with Bima99?
          </h2>
          <p className="text-xl text-gray-600">
            With over 25 years of experience in the insurance industry,
            **we&apos;ve**
            {/* FIXED: Replaced 'we've' with 'we&apos;ve' to resolve the compilation error. */}
            helped thousands of families and businesses find the perfect
            coverage for their needs. Trust our legacy of protection.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-orange-600/70 
                   transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1
                   flex flex-col items-center"
              >
                {/* Icon - Centered */}
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-orange-700 stroke-2" />
                </div>

                {/* Title - Centered */}
                <h3 className="text-2xl font-bold mb-3 text-gray-900 border-b border-blue-100 pb-2 text-center">
                  {feature.title}
                </h3>

                {/* Description - Centered */}
                <p className="text-gray-600 text-base text-center">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
