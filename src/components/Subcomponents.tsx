'use client'

import { FiCalendar, FiUsers, FiTrendingUp, FiDollarSign, FiTool, FiGlobe } from 'react-icons/fi'

export default function Subcomponents() {
  const programs = [
    {
      icon: <FiCalendar className="text-5xl" />,
      name: "Upepo Incubator",
      duration: "6-12 Month Program",
      color: "from-upepo-orange to-red-500",
      tagline: "For early-stage innovators with raw ideas",
      description: "Transform your raw idea into a validated prototype with comprehensive support and guidance.",
      features: [
        "Weekly mentorship sessions",
        "Product design guidance",
        "Cloud architecture support",
        "Prototype development",
        "Branding and positioning",
        "Go-to-market planning",
        "Access to Upepo resources"
      ]
    },
    {
      icon: <FiTrendingUp className="text-5xl" />,
      name: "Upepo Accelerator",
      duration: "3-4 Month Intensive",
      color: "from-upepo-purple to-pink-500",
      tagline: "For startups already building something",
      description: "Accelerate your growth with structured strategies and expert guidance to scale your startup.",
      features: [
        "Structured growth strategy",
        "Technical scaling support",
        "Access to expert mentors",
        "Customer acquisition planning",
        "Investor pitch preparation",
        "Market expansion guidance",
        "Demo day opportunities"
      ]
    },
    {
      icon: <FiDollarSign className="text-5xl" />,
      name: "Upepo Micro-fund",
      duration: "Rolling Applications",
      color: "from-upepo-blue to-cyan-500",
      tagline: "Small ticket support for early innovation",
      description: "Access micro-grants and resources to fuel your innovation without heavy investor pressure.",
      features: [
        "$100-$5,000 micro grants",
        "Cloud credits & hosting",
        "Domain & infrastructure support",
        "Marketing credits",
        "Design resources",
        "Developer tools access",
        "Community support"
      ]
    },
    {
      icon: <FiTool className="text-5xl" />,
      name: "Upepo Foundry",
      duration: "Ongoing",
      color: "from-upepo-green to-emerald-500",
      tagline: "The startup builder inside Upepo",
      description: "Upepo creates its own products to support and enhance the entire ecosystem.",
      features: [
        "Internal tools development",
        "Cloud cost reduction apps",
        "Simple SaaS products",
        "Developer productivity tools",
        "Cybersecurity scanners",
        "Automation platforms",
        "Template marketplaces"
      ]
    },
    {
      icon: <FiGlobe className="text-5xl" />,
      name: "Upepo Partnerships",
      duration: "Strategic Collaborations",
      color: "from-upepo-yellow to-orange-500",
      tagline: "Global collaboration engine",
      description: "Strategic partnerships with cloud providers, tech companies, and institutions worldwide.",
      features: [
        "Cloud provider partnerships",
        "Tech company collaborations",
        "University partnerships",
        "Digital community networks",
        "Government tech initiatives",
        "Global accelerator access",
        "Enterprise connections"
      ]
    }
  ]

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            🧩 Our <span className="gradient-text">Programs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Five strategic components designed to support innovators at every stage of their journey
          </p>
        </div>

        {/* Programs Grid */}
        <div className="space-y-12">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${program.color} rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300`}
            >
              <div className="absolute inset-0 bg-black/5"></div>
              <div className="relative bg-white/95 backdrop-blur-sm m-1 rounded-3xl p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Icon & Name */}
                  <div className="lg:col-span-4">
                    <div className={`inline-block bg-gradient-to-br ${program.color} p-4 rounded-2xl text-white mb-4`}>
                      {program.icon}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-upepo-dark mb-2">
                      {program.name}
                    </h3>
                    <p className={`text-lg font-semibold bg-gradient-to-r ${program.color} bg-clip-text text-transparent mb-3`}>
                      {program.duration}
                    </p>
                    <p className="text-gray-600 italic mb-4">
                      {program.tagline}
                    </p>
                    <p className="text-gray-700 text-lg">
                      {program.description}
                    </p>
                  </div>

                  {/* Right: Features */}
                  <div className="lg:col-span-8">
                    <h4 className="text-xl font-bold text-upepo-dark mb-6">What You Get:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {program.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
                        >
                          <span className={`text-2xl bg-gradient-to-r ${program.color} bg-clip-text text-transparent`}>
                            ✓
                          </span>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
