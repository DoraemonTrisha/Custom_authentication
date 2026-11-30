import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-blue-600 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">
            About LearnHub
          </h1>

          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Empowering learners with knowledge, skills, and
            opportunities to achieve their goals.
          </p>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-7 mb-4">
            LearnHub is an educational platform designed to make
            learning simple, accessible, and enjoyable for everyone.
            We believe that education is the key to personal and
            professional growth.
          </p>

          <p className="text-gray-600 leading-7">
            Our goal is to provide learners with a friendly
            environment where they can explore different subjects,
            develop new skills, and continue learning at their own
            pace.
          </p>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Why Choose LearnHub?
          </h2>

          <p className="text-gray-500">
            Making education better, one lesson at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Quality Education
            </h3>
            <p className="text-sm text-gray-500">
              Learn valuable concepts and build a strong foundation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Learn Anywhere
            </h3>
            <p className="text-sm text-gray-500">
              Explore learning opportunities whenever you need them.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Grow Your Skills
            </h3>
            <p className="text-sm text-gray-500">
              Develop your knowledge and move closer to your goals.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}