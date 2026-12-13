'use client'

import { useState } from 'react'
import { FiArrowRight, FiMail, FiCheck } from 'react-icons/fi'
import DataNotice from './DataNotice'
import { CONTACT_EMAIL, KIOTA_URL, openEmail } from '@/lib/site'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // There is no newsletter service yet: open the visitor's email app with a
    // subscribe request instead of pretending to sign them up.
    openEmail('Subscribe me to Upepo Ventures updates', [['Email', email]])
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 6000)
  }

  return (
    <section id="apply" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <div className="bg-gradient-to-br from-upepo-orange via-upepo-purple to-upepo-blue rounded-3xl overflow-hidden shadow-2xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-12 md:p-16">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Build the Future?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join Upepo Ventures and transform your innovative idea into a thriving startup. 
                Whether you're just starting or ready to scale, we have a program for you.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <FiCheck className="text-2xl flex-shrink-0" />
                  <span className="text-lg">Access to expert mentorship</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-2xl flex-shrink-0" />
                  <span className="text-lg">Funding opportunities</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-2xl flex-shrink-0" />
                  <span className="text-lg">Global partnership network</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiCheck className="text-2xl flex-shrink-0" />
                  <span className="text-lg">Technical and business support</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-upepo-dark mb-6">Apply Now</h3>
              <ApplicationForm />
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <FiMail className="text-5xl text-upepo-orange mx-auto mb-6" />
            <h3 className="text-3xl md:text-4xl font-bold text-upepo-dark mb-4">
              Stay Updated
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Subscribe to our newsletter for the latest updates, success stories, and opportunities.
            </p>
            
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-full border-2 border-gray-300 focus:border-upepo-orange focus:outline-none text-lg"
              />
              <button
                type="submit"
                disabled={subscribed}
                className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  subscribed
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-upepo-orange to-upepo-purple text-white hover:shadow-lg transform hover:scale-105'
                }`}
              >
                {subscribed ? (
                  <>
                    <FiCheck /> Press Send in your email app
                  </>
                ) : (
                  <>
                    Subscribe <FiArrowRight />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
    idea: '',
    stage: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const programs: Record<string, string> = {
      accelerator: 'Upepo Accelerator',
      microfund: 'Upepo Micro-fund',
      partnership: 'Partnership inquiry',
    }
    openEmail(`Upepo Ventures application: ${programs[formData.program] ?? formData.program}`, [
      ['Name', formData.name],
      ['Email', formData.email],
      ['Program', programs[formData.program] ?? formData.program],
      ['Current stage', formData.stage],
      ['About the idea', formData.idea],
    ])
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="bg-green-100 text-green-700 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <FiCheck className="text-4xl" />
        </div>
        <h4 className="text-2xl font-bold text-green-700 mb-2">Almost done: press Send</h4>
        <p className="text-gray-600">
          Your email app should have opened with your application filled in. Press Send there to submit it.
          If nothing opened, email your application to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="mt-4 text-sm underline text-gray-600">
          Back to the form
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-upepo-orange focus:outline-none"
          placeholder="John Doe"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-upepo-orange focus:outline-none"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label htmlFor="program" className="block text-sm font-semibold text-gray-700 mb-2">
          Program of Interest *
        </label>
        <select
          id="program"
          name="program"
          value={formData.program}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-upepo-orange focus:outline-none"
        >
          <option value="">Select a program</option>
          <option value="accelerator">Upepo Accelerator (3-4 months)</option>
          <option value="microfund">Upepo Micro-fund</option>
          <option value="partnership">Partnership Inquiry</option>
        </select>
      </div>

      <p className="text-sm text-gray-600 -mt-2">
        Early idea or first prototype? Our incubator is <a className="underline font-semibold" href={`${KIOTA_URL}/apply`}>Upepo Kiota</a>. Apply there instead.
      </p>

      <div>
        <label htmlFor="stage" className="block text-sm font-semibold text-gray-700 mb-2">
          Current Stage *
        </label>
        <select
          id="stage"
          name="stage"
          value={formData.stage}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-upepo-orange focus:outline-none"
        >
          <option value="">Select your stage</option>
          <option value="idea">Just an idea</option>
          <option value="prototype">Working on a prototype</option>
          <option value="mvp">Have an MVP</option>
          <option value="launched">Already launched</option>
          <option value="revenue">Generating revenue</option>
        </select>
      </div>

      <div>
        <label htmlFor="idea" className="block text-sm font-semibold text-gray-700 mb-2">
          Tell us about your idea *
        </label>
        <textarea
          id="idea"
          name="idea"
          value={formData.idea}
          onChange={handleChange}
          required
          rows={4}
          className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-upepo-orange focus:outline-none resize-none"
          placeholder="Describe your innovation, the problem you're solving, and your vision..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-6 py-4 rounded-lg font-bold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
      >
        Submit Application <FiArrowRight />
      </button>

      <DataNotice />
    </form>
  )
}
