"use client";

import React, { useState, FormEvent, ChangeEvent } from "react";
// The external import for Footer has been removed as the environment could not resolve the file path.

// Interface for form data for better type safety
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  insuranceType: string;
  age: string;
  zipCode: string;
  additionalInfo: string;
  consent: boolean;
}

// Defining a simple Footer component inline to ensure the code compiles without external path issues.
const Footer = () => {
  return (
    <div className="mt-10 pt-4 text-center text-xs text-gray-500 border-t border-gray-200">
      &copy; {new Date().getFullYear()} Bima99 Insurance. All rights reserved.
    </div>
  );
};

const FreeQuoteForm = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    insuranceType: "",
    age: "",
    zipCode: "",
    additionalInfo: "",
    consent: false,
  });
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);

  // Correctly type the event for input, select, and textarea elements
  // We use the same type definitions that were already correctly specified in the earlier version.
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked; // Cast for checkbox handling
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Correctly type the event for form submission using FormEvent<HTMLFormElement>
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);

    // Replace alert() with a state-based message (as per best practice)
    setSubmissionStatus(
      "Quote request submitted successfully! We will contact you shortly."
    );

    // Optionally clear the form after submission
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      insuranceType: "",
      age: "",
      zipCode: "",
      additionalInfo: "",
      consent: false,
    });

    // Clear the message after a few seconds
    setTimeout(() => setSubmissionStatus(null), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 mt-14">
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-2xl"
      >
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center border-b pb-4">
          Get Your Free Quote
        </h2>

        {submissionStatus && (
          <div className="mb-4 p-4 text-center text-sm font-medium rounded-lg text-green-800 bg-green-50">
            {submissionStatus}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-orange-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="John"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name <span className="text-orange-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-orange-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john.doe@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-orange-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 555-5555"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Insurance Type <span className="text-orange-500">*</span>
            </label>
            <select
              name="insuranceType"
              value={formData.insuranceType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150 bg-white"
              required
            >
              <option value="" disabled>
                Select Insurance Type
              </option>
              <option value="auto">Auto Insurance</option>
              <option value="home">Home Insurance</option>
              <option value="life">Life Insurance</option>
              <option value="health">Health Insurance</option>
              <option value="travel">Travel Insurance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Age
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g., 35"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              min="18"
              max="100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ZIP Code <span className="text-orange-500">*</span>
            </label>
            <input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="e.g., 90210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
              required
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Additional Information
          </label>
          <textarea
            name="additionalInfo"
            value={formData.additionalInfo}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition duration-150"
            placeholder="Tell us about your specific needs, such as the year/make/model of your car, or the size of your home..."
          ></textarea>
        </div>

        <div className="flex items-center mb-8">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="h-4 w-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
            required
          />
          <label className="ml-2 text-sm text-gray-700">
            I agree to be contacted about insurance products and services{" "}
            <span className="text-orange-500">*</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-orange-600 text-white rounded-lg font-semibold shadow-md hover:bg-teal-700 focus:ring-4 focus:ring-teal-500/50 transition duration-150"
        >
          Get My Free Quote
        </button>
        <Footer />
      </form>
    </div>
  );
};

export default FreeQuoteForm;
