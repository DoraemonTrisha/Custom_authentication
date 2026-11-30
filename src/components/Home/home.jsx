import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to LearnHub
          </h1>

          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Learn new skills, explore new ideas, and build your future.
          </p>
          <div className="max-w-xl mx-auto flex bg-white rounded-lg overflow-hidden shadow-lg">
            <input
              type="text"
              placeholder="What do you want to learn today?"
              className="flex-1 px-5 py-3 text-gray-700 outline-none"
            />

            <button className="bg-gray-900 text-white px-6 py-3 font-medium hover:bg-gray-800 transition">
              Search
            </button>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Explore Categories
        </h2>

        <p className="text-gray-500 mb-8">
          Choose a subject and start learning today.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
            <div className="text-3xl mb-4">💻</div>
            <h3 className="text-lg font-semibold text-gray-800">
              Web Development
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Learn HTML, CSS, JavaScript and React.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-lg font-semibold text-gray-800">
              Mathematics
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Improve your problem-solving skills.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
            <div className="text-3xl mb-4">🛋️</div>
            <h3 className="text-lg font-semibold text-gray-800">
              Science
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Discover the world through science.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-lg font-semibold text-gray-800">
              English
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Build your vocabulary and communication.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Keep Learning, Keep Growing!
            </h2>

            <p className="text-gray-500">
              Every new lesson brings you one step closer to your goals.
            </p>
          </div>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition whitespace-nowrap">
            Start Learning
          </button>
        </div>
      </section>
    </div>
  );
}
