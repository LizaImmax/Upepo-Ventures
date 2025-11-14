'use client'

import { useState } from 'react'
import { FiArrowLeft, FiUpload, FiCheck } from 'react-icons/fi'
import Link from 'next/link'

export default function IncubatorApplication() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    email: '',
    phone: '',
    location: '',
    
    // Idea Info
    projectName: '',
    projectDescription: '',
    problem: '',
    solution: '',
    targetMarket: '',
    
    // Team Info
    teamSize: '1',
    coFounders: '',
    technicalBackground: '',
    
    // Additional
    whyUpepo: '',
    currentStage: '',
    linkedinUrl: '',
    githubUrl: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, send to API
    console.log('Incubator application:', formData)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-upepo-orange/10 via-upepo-purple/10 to-upepo-blue/10 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-4xl text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Application Submitted! 🎉</h1>
          <p className="text-xl text-gray-600 mb-8">
            Thank you for applying to the Upepo Incubator. We've received your application and our team will review it carefully.
          </p>
          <div className="bg-upepo-orange/10 border-l-4 border-upepo-orange rounded-lg p-6 mb-8 text-left">
            <h3 className="font-bold text-lg mb-2">What happens next?</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• You'll receive a confirmation email within 24 hours</li>
              <li>• Our team will review your application (typically 2-3 weeks)</li>
              <li>• Promising applications will be invited for an interview</li>
              <li>• Final decisions will be communicated via email</li>
            </ul>
          </div>
          <Link 
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-upepo-orange/10 via-upepo-purple/10 to-upepo-blue/10 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-upepo-purple hover:text-upepo-orange transition-colors mb-6"
          >
            <FiArrowLeft /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Apply to Upepo Incubator
          </h1>
          <p className="text-xl text-gray-600">
            6-12 month program for early-stage innovators with raw ideas
          </p>
        </div>

        {/* Application Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-10">
          {/* Personal Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-orange">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="+254 700 000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Nairobi, Kenya"
                />
              </div>
            </div>
          </div>

          {/* Project/Idea Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-orange">
              Your Idea
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="projectName"
                  required
                  value={formData.projectName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="My Awesome Startup"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brief Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="projectDescription"
                  required
                  value={formData.projectDescription}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="In 2-3 sentences, describe your idea..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What problem are you solving? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="problem"
                  required
                  value={formData.problem}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Describe the problem in detail..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How will you solve it? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="solution"
                  required
                  value={formData.solution}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Describe your solution approach..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Market <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="targetMarket"
                  required
                  value={formData.targetMarket}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Who are your target customers?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Stage <span className="text-red-500">*</span>
                </label>
                <select
                  name="currentStage"
                  required
                  value={formData.currentStage}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                >
                  <option value="">Select stage...</option>
                  <option value="idea">Just an idea</option>
                  <option value="research">Doing research</option>
                  <option value="prototype">Building a prototype</option>
                  <option value="mvp">Have an MVP</option>
                  <option value="early-users">Have early users</option>
                </select>
              </div>
            </div>
          </div>

          {/* Team Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-orange">
              Team Information
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Team Size <span className="text-red-500">*</span>
                </label>
                <select
                  name="teamSize"
                  required
                  value={formData.teamSize}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                >
                  <option value="1">Just me (solo founder)</option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4+">4+ people</option>
                </select>
              </div>
              {formData.teamSize !== '1' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tell us about your co-founders
                  </label>
                  <textarea
                    name="coFounders"
                    value={formData.coFounders}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                    placeholder="Names, roles, backgrounds..."
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Technical Background <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="technicalBackground"
                  required
                  value={formData.technicalBackground}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Tell us about your technical skills and experience..."
                />
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-orange">
              Additional Information
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Why Upepo Ventures? <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="whyUpepo"
                  required
                  value={formData.whyUpepo}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                  placeholder="Why are you applying to Upepo Ventures? What do you hope to achieve?"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    GitHub Profile
                  </label>
                  <input
                    type="url"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-purple focus:border-transparent"
                    placeholder="https://github.com/yourusername"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-upepo-orange via-upepo-purple to-upepo-blue text-white py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Submit Application
            </button>
            <p className="text-sm text-gray-500 text-center mt-4">
              By submitting this form, you agree to our terms and conditions
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
