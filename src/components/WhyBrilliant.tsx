'use client'

import { FiArrowRight, FiUsers, FiCode, FiZap, FiTrendingUp } from 'react-icons/fi'

export default function WhyBrilliant() {
  const transformations = [
    { from: "Learners", to: "Builders", icon: <FiUsers className="text-3xl" />, color: "from-blue-500 to-cyan-500" },
    { from: "Builders", to: "Innovators", icon: <FiCode className="text-3xl" />, color: "from-cyan-500 to-purple-500" },
    { from: "Innovators", to: "Startup Founders", icon: <FiZap className="text-3xl" />, color: "from-purple-500 to-pink-500" },
    { from: "Founders", to: "Success Stories", icon: <FiTrendingUp className="text-3xl" />, color: "from-pink-500 to-orange-500" }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-upepo-dark via-gray-900 to-upepo-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            💡 Why Upepo Ventures is <span className="bg-gradient-to-r from-upepo-orange via-upepo-yellow to-upepo-green bg-clip-text text-transparent">Brilliant</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We close the loop of the entire ecosystem. This is how Upepo becomes a legacy platform.
          </p>
        </div>

        {/* Transformation Journey */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
            The Transformation Journey
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {transformations.map((transform, index) => (
              <div key={index} className="relative">
                <div className={`bg-gradient-to-br ${transform.color} rounded-2xl p-6 hover:scale-105 transition-transform duration-300`}>
                  <div className="text-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 inline-block mb-4">
                      {transform.icon}
                    </div>
                    <div className="text-lg font-semibold mb-2">{transform.from}</div>
                    <FiArrowRight className="mx-auto text-2xl mb-2" />
                    <div className="text-xl font-bold">{transform.to}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h4 className="text-2xl font-bold mb-4 text-upepo-orange">You're Not Just Teaching</h4>
            <p className="text-gray-300">
              We provide hands-on experience, real-world challenges, and practical skills that go beyond traditional education.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h4 className="text-2xl font-bold mb-4 text-upepo-purple">Not Just Inspiring</h4>
            <p className="text-gray-300">
              We turn inspiration into action with structured programs, mentorship, and resources that make dreams achievable.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h4 className="text-2xl font-bold mb-4 text-upepo-green">Not Just Connecting</h4>
            <p className="text-gray-300">
              We create tangible opportunities through partnerships, investments, and startup launches that drive real impact.
            </p>
          </div>
        </div>

        {/* Big Statement */}
        <div className="bg-gradient-to-r from-upepo-orange via-upepo-purple to-upepo-blue rounded-3xl p-12 text-center">
          <h3 className="text-3xl md:text-5xl font-bold mb-6">
            We Are Creating Future Tech Companies
          </h3>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            This is how Upepo becomes a legacy platform
          </p>
          <div className="inline-flex items-center gap-2 bg-white text-upepo-dark px-8 py-4 rounded-full font-bold text-lg">
            <span>🌟</span>
            <span>Join the Movement</span>
            <FiArrowRight />
          </div>
        </div>
      </div>
    </section>
  )
}
