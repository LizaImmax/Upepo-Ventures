'use client'

import { FiTarget, FiZap, FiTrendingUp, FiUsers } from 'react-icons/fi'

export default function WhatWeAre() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            What is <span className="gradient-text">Upepo Ventures?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upepo Ventures is the visionary, high-impact, long-term branch of the Upepo ecosystem.
            We position Upepo not just as a learning and tech community, but as a future powerhouse
            that builds, funds, and accelerates innovation.
          </p>
        </div>

        {/* Main Definition */}
        <div className="bg-gradient-to-br from-upepo-orange/10 via-upepo-purple/10 to-upepo-blue/10 rounded-3xl p-8 md:p-12 mb-12">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-upepo-dark mb-6">
              Innovation Fund + Startup Builder + Accelerator + Investment Arm
            </h3>
            <div className="h-1 w-32 bg-gradient-to-r from-upepo-orange to-upepo-purple mx-auto mb-8"></div>
          </div>

          {/* Grid of What We Do */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <FiTarget className="text-upepo-orange text-3xl mb-4" />
              <h4 className="text-xl font-bold text-upepo-dark mb-3">Support Innovators</h4>
              <p className="text-gray-600">
                Support African and global tech innovators with resources, mentorship, and funding to turn their visions into reality.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <FiZap className="text-upepo-purple text-3xl mb-4" />
              <h4 className="text-xl font-bold text-upepo-dark mb-3">Incubate Ideas</h4>
              <p className="text-gray-600">
                Ideas born inside the Upepo ecosystem are incubated in Upepo Kiota, then come to Ventures to grow and raise investment.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <FiTrendingUp className="text-upepo-blue text-3xl mb-4" />
              <h4 className="text-xl font-bold text-upepo-dark mb-3">Launch Startups</h4>
              <p className="text-gray-600">
                Launch early-stage startups with comprehensive support from prototype to product to market-ready company.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <FiUsers className="text-upepo-green text-3xl mb-4" />
              <h4 className="text-xl font-bold text-upepo-dark mb-3">Build Partnerships</h4>
              <p className="text-gray-600">
                Partner with cloud companies, accelerators, and big tech to scale innovation and create global opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center bg-upepo-dark text-white rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            🌟 The Ultimate Expression of Upepo's Mission
          </h3>
          <p className="text-lg md:text-xl opacity-90">
            Uplifting. Building. Empowering. Scaling.
          </p>
        </div>
      </div>
    </section>
  )
}
