// src/components/Newsletter.jsx
import React from "react";

function Newsletter() {
  return (
    <div className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Subscribe to our Newsletter
      </h2>
      <p className="text-gray-600 mb-6">
        Get the latest updates on new arrivals and special offers.
      </p>
      <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default Newsletter;
