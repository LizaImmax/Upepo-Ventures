'use client'

import { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is Upepo Ventures?",
          a: "Upepo Ventures is a comprehensive innovation ecosystem combining an innovation fund, startup builder, accelerator, and investment arm. We support African and global tech innovators from idea stage to successful companies."
        },
        {
          q: "Who can apply to Upepo Ventures?",
          a: "Anyone with an innovative tech idea or early-stage startup can apply. We especially welcome builders from the Upepo ecosystem (Upepo Learn, Labs, Network, Voices, and Exchange), but applications are open to all passionate innovators."
        },
        {
          q: "Is there an application fee?",
          a: "No, applying to any Upepo Ventures program is completely free. We believe in removing barriers to innovation."
        }
      ]
    },
    {
      category: "Programs",
      questions: [
        {
          q: "Where do I apply with an early idea?",
          a: "Incubation happens in Upepo Kiota, the Upepo ecosystem's incubator. If you have a prototype or a validated idea, apply on the Kiota site (upepo-kiota.immaxliza.workers.dev/apply). The Accelerator (3-4 months) is for startups already building something, focusing on growth and scaling."
        },
        {
          q: "How does the Micro-fund work?",
          a: "Our Micro-fund provides small grants ($100-$5,000) plus cloud credits, hosting, and other resources. It's designed to fuel early innovation without equity requirements or heavy investor pressure."
        },
        {
          q: "Can I participate in multiple programs?",
          a: "Yes. A founder can incubate their project in Upepo Kiota, apply for a micro-grant, and then join the Accelerator as they grow."
        }
      ]
    },
    {
      category: "Application Process",
      questions: [
        {
          q: "How long does the application process take?",
          a: "We review applications on a rolling basis. You'll typically hear back within 2-3 weeks. For promising applications, we may schedule an interview within the first week."
        },
        {
          q: "What do you look for in applications?",
          a: "We value innovation, impact potential, technical feasibility, founder commitment, and alignment with our mission. We especially appreciate solutions addressing real problems in African and global markets."
        },
        {
          q: "What happens after I apply?",
          a: "After submitting your application, our team reviews it. Shortlisted candidates are invited for an interview. Selected founders receive an offer letter with program details and next steps."
        }
      ]
    },
    {
      category: "Support & Resources",
      questions: [
        {
          q: "What kind of mentorship do you provide?",
          a: "You'll get weekly one-on-one sessions with experienced mentors, access to technical experts, business strategists, and industry specialists. We also facilitate peer learning among cohort members."
        },
        {
          q: "Do you take equity?",
          a: "It depends on the program. Upepo Kiota (incubation) and the Micro-fund don't take equity. The Accelerator may involve equity or service-based partnerships, which we discuss openly and agree in writing before anything is decided."
        },
        {
          q: "What technical resources are available?",
          a: "We provide cloud credits (AWS, Azure, GCP), development tools, design resources, domain hosting, API access, and more. You'll also get access to the entire Upepo ecosystem's tools and platforms."
        }
      ]
    },
    {
      category: "Partnerships",
      questions: [
        {
          q: "How can my company partner with Upepo Ventures?",
          a: "We welcome partnerships with cloud providers, tech companies, accelerators, universities, and organizations. Contact us through our partnership inquiry form or email upepoecosystem@gmail.com."
        },
        {
          q: "What are the benefits of partnering?",
          a: "Partners gain access to emerging talent, early-stage innovation, potential acquisition targets, brand visibility in the African tech ecosystem, and opportunities to give back to the community."
        }
      ]
    }
  ]

  const allQuestions = faqs.flatMap((category, categoryIndex) =>
    category.questions.map((q, questionIndex) => ({
      ...q,
      category: category.category,
      index: categoryIndex * 100 + questionIndex
    }))
  )

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-upepo-dark mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about Upepo Ventures
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {allQuestions.map((item) => (
            <div
              key={item.index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === item.index ? null : item.index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <span className="text-sm font-semibold text-upepo-orange mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-upepo-dark">
                    {item.q}
                  </h3>
                </div>
                <div className="ml-4 flex-shrink-0">
                  {openIndex === item.index ? (
                    <FiChevronUp className="text-2xl text-upepo-orange" />
                  ) : (
                    <FiChevronDown className="text-2xl text-gray-400" />
                  )}
                </div>
              </button>
              
              {openIndex === item.index && (
                <div className="px-6 pb-5 animate-fadeIn">
                  <p className="text-gray-700 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-upepo-orange/10 via-upepo-purple/10 to-upepo-blue/10 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-upepo-dark mb-3">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            We're here to help! Reach out to our team and we'll get back to you as soon as possible.
          </p>
          <a
            href="#contact"
            className="inline-block bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
