'use client'

import { FiStar } from 'react-icons/fi'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Kemi Adeyemi",
      role: "Founder, DataFlow Analytics",
      program: "Incubator Graduate",
      quote: "Upepo Ventures transformed my idea into a real business. The mentorship, resources, and network were invaluable. Within 8 months, we went from concept to our first paying customers.",
      avatar: "👩🏾‍💼",
      color: "from-upepo-orange to-red-500"
    },
    {
      name: "James Okello",
      role: "CEO, CloudSync",
      program: "Accelerator Participant",
      quote: "The accelerator program helped us scale from 100 to 10,000 users. The technical guidance and growth strategies were exactly what we needed at our stage.",
      avatar: "👨🏿‍💻",
      color: "from-upepo-purple to-pink-500"
    },
    {
      name: "Fatima Hassan",
      role: "CTO, SecureNet",
      program: "Micro-fund Recipient",
      quote: "The micro-grant allowed us to build our MVP without giving up equity. Upepo believed in us when we were just getting started, and that made all the difference.",
      avatar: "👩🏽‍🔬",
      color: "from-upepo-blue to-cyan-500"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            What Our <span className="gradient-text">Founders</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from innovators we've supported on their journey
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-transparent"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="text-upepo-yellow fill-upepo-yellow" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 text-lg italic leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <div className={`bg-gradient-to-br ${testimonial.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-upepo-dark">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className={`text-xs font-semibold bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`}>
                    {testimonial.program}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
