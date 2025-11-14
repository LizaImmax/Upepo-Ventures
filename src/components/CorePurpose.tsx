'use client'

import { FiSearch, FiCode, FiDollarSign, FiGlobe } from 'react-icons/fi'

export default function CorePurpose() {
  const purposes = [
    {
      icon: <FiSearch className="text-4xl text-upepo-orange" />,
      number: "01",
      title: "Discover Promising Builders",
      description: "Talented people rise through Upepo Learn, Labs, Network, Voices, and Exchange. Upepo Ventures becomes their next step.",
      highlights: [
        "Identify talent across the ecosystem",
        "Nurture emerging innovators",
        "Create clear pathways to success"
      ]
    },
    {
      icon: <FiCode className="text-4xl text-upepo-purple" />,
      number: "02",
      title: "Develop Prototypes & Startups",
      description: "Help early-stage innovators transform ideas into real products and companies.",
      highlights: [
        "Cloud tools & security solutions",
        "Internal SaaS products",
        "AI-based tools & automations",
        "Monitoring dashboards",
        "Micro SaaS & open-source utilities"
      ]
    },
    {
      icon: <FiDollarSign className="text-4xl text-upepo-blue" />,
      number: "03",
      title: "Invest & Co-Build",
      description: "Eventually invest in or co-build startups through multiple pathways.",
      highlights: [
        "Micro-investments",
        "Service-based equity",
        "Co-founding partnerships",
        "Mentorship & incubation",
        "Resource exchange"
      ]
    },
    {
      icon: <FiGlobe className="text-4xl text-upepo-green" />,
      number: "04",
      title: "Global Representation",
      description: "Represent Upepo on the world stage and build strategic connections.",
      highlights: [
        "Strategic partnerships",
        "Conference presence",
        "Accelerator collaborations",
        "Startup showcases"
      ]
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            🔥 Our <span className="gradient-text">Core Purpose</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Four pillars that drive our mission to transform the innovation landscape
          </p>
        </div>

        {/* Purpose Cards */}
        <div className="space-y-8">
          {purposes.map((purpose, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-8">
                {/* Number & Icon */}
                <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                  <span className="text-6xl font-bold text-gray-200 mb-4">
                    {purpose.number}
                  </span>
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-2xl">
                    {purpose.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-upepo-dark mb-3">
                    {purpose.title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6">
                    {purpose.description}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {purpose.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-upepo-orange text-xl">•</span>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
