'use client'

import { FiArrowRight, FiZap, FiTrendingUp, FiGlobe } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center bg-white rounded-full px-4 py-2 shadow-md mb-8">
            <span className="text-upepo-orange font-semibold text-sm">
              🌟 Innovation Fund + Startup Builder + Accelerator
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-upepo-dark mb-6">
            Building the Future of
            <br />
            <span className="gradient-text">African Innovation</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
            We discover, fund, and accelerate groundbreaking tech startups.
            <br />
            From idea to prototype to global impact.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="#apply"
              className="bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              Apply Now <FiArrowRight />
            </a>
            <a
              href="#about"
              className="bg-white text-upepo-dark px-8 py-4 rounded-full font-bold text-lg border-2 border-upepo-dark hover:bg-upepo-dark hover:text-white transition-all duration-300"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <FiZap className="text-upepo-orange text-4xl mb-3 mx-auto" />
              <h3 className="text-3xl font-bold text-upepo-dark mb-2">Kiota</h3>
              <p className="text-gray-600">Incubation, with Upepo Kiota</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <FiTrendingUp className="text-upepo-purple text-4xl mb-3 mx-auto" />
              <h3 className="text-3xl font-bold text-upepo-dark mb-2">3-4</h3>
              <p className="text-gray-600">Month Acceleration</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <FiGlobe className="text-upepo-blue text-4xl mb-3 mx-auto" />
              <h3 className="text-3xl font-bold text-upepo-dark mb-2">Global</h3>
              <p className="text-gray-600">Partnership Network</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
