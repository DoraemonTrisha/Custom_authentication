import React from "react";

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-blue-600 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">
            LearnHub Blog
          </h1>

          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Explore educational articles, learning tips, and
            useful resources to help you grow.
          </p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Latest Articles
          </h2>

          <p className="text-gray-500">
            Discover something new and improve your knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition">
            <div className="bg-blue-100 h-40 flex items-center justify-center">
              <span className="text-6xl">💻</span>
            </div>

            <div className="p-6">
              <span className="text-sm font-medium text-blue-600">
                Web Development
              </span>

              <h3 className="text-xl font-bold text-gray-800 mt-3 mb-3">
                Getting Started with React
              </h3>

              <p className="text-gray-500 text-sm leading-6 mb-5">
                Learn the basics of React and discover how to
                build interactive user interfaces.
              </p>

              <a
                href="#"
                className="text-blue-600 font-semibold hover:text-blue-800 transition"
              >
                Read More →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition">
            <div className="bg-green-100 h-40 flex items-center justify-center">
              <span className="text-6xl">📚</span>
            </div>
            <div className="p-6">
              <span className="text-sm font-medium text-green-600">
                Study Tips
              </span>

              <h3 className="text-xl font-bold text-gray-800 mt-3 mb-3">
                5 Ways to Study Smarter
              </h3>

              <p className="text-gray-500 text-sm leading-6 mb-5">
                Discover simple techniques to improve focus,
                remember information, and study effectively.
              </p>

              <a
                href="#"
                className="text-blue-600 font-semibold hover:text-blue-800 transition"
              >
                Read More →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition">
            <div className="bg-purple-100 h-40 flex items-center justify-center">
              <span className="text-6xl">🚀</span>
            </div>

            <div className="p-6">
              <span className="text-sm font-medium text-purple-600">
                Career Growth
              </span>

              <h3 className="text-xl font-bold text-gray-800 mt-3 mb-3">
                Skills for Your Future
              </h3>

              <p className="text-gray-500 text-sm leading-6 mb-5">
                Explore useful skills that can help you prepare
                for future learning and career opportunities.
              </p>

              <a
                href="#"
                className="text-blue-600 font-semibold hover:text-blue-800 transition"
              >
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}