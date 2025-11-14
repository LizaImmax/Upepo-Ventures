'use client'

import { FiAward, FiCloud, FiCode, FiGlobe } from 'react-icons/fi'

export default function Partners() {
  const partnerTypes = [
    {
      icon: <FiCloud className="text-4xl" />,
      title: "Cloud Providers",
      color: "from-blue-500 to-cyan-500",
      partners: ["AWS", "Google Cloud", "Microsoft Azure", "Digital Ocean"],
      description: "Strategic partnerships providing cloud credits and infrastructure support"
    },
    {
      icon: <FiCode className="text-4xl" />,
      title: "Tech Companies",
      color: "from-purple-500 to-pink-500",
      partners: ["GitHub", "Vercel", "MongoDB", "Stripe"],
      description: "Technology partners offering tools, resources, and expertise"
    },
    {
      icon: <FiGlobe className="text-4xl" />,
      title: "Accelerators",
      color: "from-orange-500 to-red-500",
      partners: ["Y Combinator", "Techstars", "500 Global", "Seedstars"],
      description: "Global accelerator network providing mentorship and investment"
    },
    {
      icon: <FiAward className="text-4xl" />,
      title: "Institutions",
      color: "from-green-500 to-emerald-500",
      partners: ["Universities", "Gov Tech", "NGOs", "Research Labs"],
      description: "Academic and institutional partners driving innovation"
    }
  ]

  const successStories = [
    {
      name: "CloudOps Pro",
      founder: "Sarah Mwangi",
      category: "Cloud Management",
      achievement: "Raised $500K seed round",
      image: "🚀",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "SecureAuth AI",
      founder: "David Okonkwo",
      category: "Cybersecurity",
      achievement: "10K+ users in 6 months",
      image: "🔐",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "DevFlow",
      founder: "Amara Kamara",
      category: "Developer Tools",
      achievement: "Acquired by major tech company",
      image: "⚡",
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <section id="partners" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            Our <span className="gradient-text">Partners</span> & Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building a global network of strategic partnerships to support our innovators
          </p>
        </div>

        {/* Partner Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {partnerTypes.map((type, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-block bg-gradient-to-br ${type.color} p-4 rounded-xl text-white mb-4`}>
                {type.icon}
              </div>
              <h3 className="text-2xl font-bold text-upepo-dark mb-3">{type.title}</h3>
              <p className="text-gray-600 mb-6">{type.description}</p>
              <div className="flex flex-wrap gap-2">
                {type.partners.map((partner, idx) => (
                  <span
                    key={idx}
                    className={`px-4 py-2 bg-gradient-to-r ${type.color} text-white rounded-full text-sm font-semibold`}
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-upepo-dark mb-12">
            🌟 Success Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-upepo-orange transition-all duration-300 hover:scale-105"
              >
                <div className={`text-6xl mb-4 bg-gradient-to-br ${story.color} w-20 h-20 flex items-center justify-center rounded-2xl`}>
                  {story.image}
                </div>
                <h4 className="text-xl font-bold text-upepo-dark mb-2">{story.name}</h4>
                <p className="text-sm text-gray-500 mb-1">{story.category}</p>
                <p className="text-gray-700 font-semibold mb-3">Founded by {story.founder}</p>
                <div className={`bg-gradient-to-r ${story.color} text-white px-3 py-2 rounded-lg text-sm font-semibold inline-block`}>
                  {story.achievement}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA for Partners */}
        <div className="mt-12 text-center bg-gradient-to-r from-upepo-orange via-upepo-purple to-upepo-blue rounded-3xl p-8 md:p-12 text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Want to Partner With Us?
          </h3>
          <p className="text-xl mb-8 text-white/90">
            Join our network of partners supporting the next generation of African innovators
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-upepo-dark px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
