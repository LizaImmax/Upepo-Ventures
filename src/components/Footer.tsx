'use client'

import { FiMail, FiMapPin, FiGithub, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi'
import { useState } from 'react'
import { CONTACT_EMAIL, KIOTA_URL, openEmail } from '@/lib/site'

export default function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openEmail(`Message from ${formData.name} via the Upepo Ventures site`, [
      ['Name', formData.name],
      ['Email', formData.email],
      ['Message', formData.message],
    ])
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 8000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const quickLinks = [
    { name: 'About Upepo', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Apply Now', href: '#apply' },
    { name: 'Partners', href: '#partners' },
  ]

  const programs = [
    { name: 'Incubator (Upepo Kiota)', href: KIOTA_URL },
    { name: 'Accelerator', href: '#programs' },
    { name: 'Micro-fund', href: '#programs' },
    { name: 'Foundry', href: '#programs' },
    { name: 'Partnerships', href: '#programs' },
  ]

  const ecosystem = [
    { name: 'Upepo Kiota', href: KIOTA_URL },
    { name: 'Upepo Labs', href: 'https://upepo-labs-2.immaxliza.workers.dev/' },
    { name: 'Upepo Learn', href: 'https://upepo-learn.vercel.app/' },
    { name: 'Upepo Network', href: 'https://upepo-network.vercel.app/' },
    { name: 'Upepo Voices', href: 'https://upepo-voices.vercel.app/' },
  ]

  return (
    <footer className="bg-upepo-dark text-white">
      {/* Contact Form Section */}
      <div id="contact" className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Get in <span className="bg-gradient-to-r from-upepo-orange to-upepo-purple bg-clip-text text-transparent">Touch</span>
              </h3>
              <p className="text-xl text-gray-300 mb-8">
                Have questions? Want to partner with us? We'd love to hear from you.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-upepo-orange/20 p-3 rounded-lg">
                    <FiMail className="text-2xl text-upepo-orange" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <a href="mailto:upepoecosystem@gmail.com" className="text-gray-300 hover:text-upepo-orange transition-colors">
                      upepoecosystem@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-upepo-purple/20 p-3 rounded-lg">
                    <FiMapPin className="text-2xl text-upepo-purple" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Location</h4>
                    <p className="text-gray-300">
                      Building Innovation Globally<br />
                      Africa & Beyond
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="bg-white/10 hover:bg-upepo-orange transition-colors p-3 rounded-lg">
                    <FiTwitter className="text-xl" />
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-upepo-orange transition-colors p-3 rounded-lg">
                    <FiLinkedin className="text-xl" />
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-upepo-orange transition-colors p-3 rounded-lg">
                    <FiGithub className="text-xl" />
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-upepo-orange transition-colors p-3 rounded-lg">
                    <FiInstagram className="text-xl" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="bg-green-500/20 text-green-400 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <FiMail className="text-4xl" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Press Send in your email app</h4>
                  <p className="text-gray-300">Your message is ready in your email app. If nothing opened, write to {CONTACT_EMAIL}.</p>
                </div>
              ) : (
                <>
                  <h4 className="text-2xl font-bold mb-6">Send us a message</h4>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-upepo-orange focus:outline-none text-white placeholder-gray-400"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-upepo-orange focus:outline-none text-white placeholder-gray-400"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-semibold mb-2">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-upepo-orange focus:outline-none text-white placeholder-gray-400 resize-none"
                        placeholder="Tell us what you're thinking..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span className="bg-gradient-to-r from-upepo-orange to-upepo-purple bg-clip-text text-transparent">
                🚀 Upepo Ventures
              </span>
            </h3>
            <p className="text-gray-300 mb-6">
              Building the future of African innovation through incubation, acceleration, and strategic investment.
            </p>
            <p className="text-sm text-gray-400">
              Transforming learners into builders, builders into innovators, and innovators into successful startup founders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-300 hover:text-upepo-orange transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold text-lg mb-4">Programs</h4>
            <ul className="space-y-2">
              {programs.map((program) => (
                <li key={program.name}>
                  <a href={program.href} className="text-gray-300 hover:text-upepo-orange transition-colors">
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h4 className="font-bold text-lg mb-4">Ecosystem</h4>
            <ul className="space-y-2">
              {ecosystem.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-300 hover:text-upepo-orange transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Upepo Ventures. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-upepo-orange transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-upepo-orange transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-upepo-orange transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
