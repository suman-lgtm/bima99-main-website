import { Car, Home, Heart, Shield } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Auto Insurance",
    description:
      "Comprehensive coverage for your vehicle with competitive rates and excellent customer service.",
    features: [
      "Liability Coverage",
      "Collision & Comprehensive",
      "Roadside Assistance",
    ],
  },
  {
    icon: Home,
    title: "Home Insurance",
    description:
      "Protect your home and belongings with our comprehensive homeowner's insurance policies.",
    features: [
      "Property Protection",
      "Personal Liability",
      "Natural Disaster Coverage",
    ],
  },
  {
    icon: Heart,
    title: "Life Insurance",
    description:
      "Secure your family's financial future with our flexible life insurance options.",
    features: [
      "Term Life Insurance",
      "Whole Life Insurance",
      "Universal Life Insurance",
    ],
  },
  {
    icon: Shield,
    title: "Health Insurance",
    description:
      "Quality healthcare coverage to keep you and your family healthy and protected.",
    features: [
      "Individual & Family Plans",
      "Preventive Care",
      "Prescription Coverage",
    ],
  },
];

const Services = () => {
  return (
    // Set background to white/off-white
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - ADDED THIS BLOCK */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive coverage options designed to protect you, your family,
            and your assets at every stage of life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm p-5 sm:p-6
                   transition-transform duration-300 ease-in-out
                   hover:-translate-y-2 hover:shadow-lg flex flex-col items-center"
              >
                {/* Icon */}
                <div className="w-16 h-16 sm:w-14 sm:h-14 rounded-lg bg-orange-200 flex items-center justify-center mb-4 sm:mb-6">
                  <Icon className="w-10 h-10 sm:w-8 sm:h-8 text-orange-600" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl sm:text-xl font-semibold mb-2 text-gray-900 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-lg sm:text-base text-center">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start text-gray-700 text-lg sm:text-base"
                    >
                      <span className="text-orange-400 mr-2 mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
