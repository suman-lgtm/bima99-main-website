"use client";

import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Lightbulb,
  Award,
  Heart,
} from "lucide-react";

const jobOpenings = [
  {
    id: 1,
    title: "Insurance Sales Executive",
    location: "Kolkata, India",
    type: "Full-time",
    description:
      "Looking for motivated individuals with strong communication skills to help customers choose the right insurance plans.",
  },
  {
    id: 2,
    title: "Customer Support Specialist",
    location: "Remote / Hybrid",
    type: "Full-time",
    description:
      "Assist policyholders with inquiries, claims, and renewals. Prior customer service experience preferred.",
  },
  {
    id: 3,
    title: "Marketing Associate",
    location: "Kolkata, India",
    type: "Internship",
    description:
      "Join our marketing team to drive campaigns and brand awareness for Bima99’s insurance solutions.",
  },
];

const CareersPage = () => {
  return (
    <section className="bg-background min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Careers at Bima99.in
          </h1>
          <p className="text-muted-foreground max-w-3xl mx-auto mt-4 leading-relaxed">
            At <span className="font-semibold text-orange-600">Bima99.in</span>,
            we believe that true success lies in empowering people — both our
            customers and our team members. Our mission is to make insurance
            simple, transparent, and accessible to every individual and business
            in India. We’re not just selling policies; we’re building trust,
            financial resilience, and peace of mind for millions of families.
          </p>
          <p className="text-muted-foreground max-w-3xl mx-auto mt-4 leading-relaxed">
            Join a team of passionate professionals who are committed to
            innovation, collaboration, and customer excellence. Whether you’re a
            seasoned expert or just starting your career, we’ll give you the
            support, mentorship, and opportunity to grow in a fast-evolving
            industry.
          </p>
        </div>

        {/* Why Work With Us */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Users,
              title: "Collaborative Culture",
              desc: "We work as one team — sharing ideas, supporting each other, and celebrating every success together.",
            },
            {
              icon: Lightbulb,
              title: "Innovation at the Core",
              desc: "We leverage technology to simplify insurance and bring modern, customer-first solutions to the market.",
            },
            {
              icon: Award,
              title: "Growth & Recognition",
              desc: "We celebrate performance and provide continuous opportunities for career development and learning.",
            },
            {
              icon: Heart,
              title: "Inclusive Workplace",
              desc: "We’re proud of our inclusive environment where diversity is embraced and every voice is heard.",
            },
            {
              icon: Briefcase,
              title: "Purpose-Driven Impact",
              desc: "Every role at Bima99.in contributes directly to improving the financial safety of individuals and families.",
            },
            {
              icon: Clock,
              title: "Work-Life Balance",
              desc: "We promote flexible schedules and a supportive work environment to help you thrive personally and professionally.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm text-center flex flex-col items-center justify-center hover:shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:scale-100"
            >
              <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-orange-50 transition-all duration-300 hover:bg-orange-100">
                <item.icon className="w-8 h-8 text-orange-600 transition-transform duration-300 hover:scale-110" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Job Listings */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Current Openings
          </h2>
          <p className="text-gray-600">
            Explore exciting opportunities and be a part of our journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {jobOpenings.map((job) => (
            <div
              key={job.id}
              className="bg-white shadow-md border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                {job.title}
              </h2>

              <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1 text-orange-600" />
                  {job.location}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1 text-orange-600" />
                  {job.type}
                </span>
              </div>

              <p className="text-gray-600 mb-6">{job.description}</p>

              <button className="px-5 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">
            Don’t see a role that fits?
          </h3>
          <p className="text-gray-600 mb-6">
            We’re always on the lookout for talented, driven individuals. Send
            us your resume, and we’ll contact you when a suitable position opens
            up.
          </p>
          <a
            href="mailto:careers@bima99.in"
            className="inline-block px-6 py-3 bg-gradient-to-r from-orange-600 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Send Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default CareersPage;
