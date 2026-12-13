'use client'

import { useState } from 'react'
import { FiArrowLeft, FiUpload, FiCheck, FiLink } from 'react-icons/fi'
import Link from 'next/link'
import DataNotice from '@/components/DataNotice'
import { CONTACT_EMAIL, openEmail } from '@/lib/site'

// "fullName" -> "Full name", used as labels in the emailed application.
const label = (key: string) => {
  const words = key.replace(/([A-Z])/g, ' $1').toLowerCase().replace(/\burl\b/g, 'URL')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

export default function AcceleratorApplication() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    // Personal Info
    fullName: '',
    email: '',
    phone: '',
    location: '',
    
    // Company Info
    companyName: '',
    companyDescription: '',
    websiteUrl: '',
    foundedDate: '',
    incorporationStatus: '',
    
    // Product Info
    productDescription: '',
    currentTraction: '',
    monthlyRevenue: '',
    totalUsers: '',
    keyMetrics: '',
    
    // Market Info
    targetMarket: '',
    competitors: '',
    uniqueValue: '',
    
    // Team Info
    teamSize: '',
    foundersBackground: '',
    keyTeamMembers: '',
    
    // Funding & Goals
    previousFunding: '',
    fundingToDate: '',
    primaryGoal: '',
    threeMonthGoals: '',
    
    // Links
    pitchDeckUrl: '',
    demoVideoUrl: '',
    linkedinUrl: '',
    githubUrl: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    openEmail(
      `Upepo Accelerator application: ${formData.companyName || formData.fullName}`,
      Object.entries(formData).map(([key, value]) => [label(key), String(value)] as [string, string]),
    )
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
      <div className="min-h-screen bg-gradient-to-br from-upepo-blue/10 via-upepo-purple/10 to-upepo-orange/10 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-4xl text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Almost done: press Send</h1>
          <p className="text-xl text-gray-600 mb-8">
            Your email app should have opened with your application filled in. Press Send there to submit it to the Upepo Accelerator.
            If nothing opened, email your application to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <div className="bg-upepo-blue/10 border-l-4 border-upepo-blue rounded-lg p-6 mb-8 text-left">
            <h3 className="font-bold text-lg mb-2">What's next?</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• We reply to confirm we&apos;ve received it</li>
              <li>• Team review (1-2 weeks for qualified startups)</li>
              <li>• Selected applicants invited to pitch (video call)</li>
              <li>• Final cohort announced within 3 weeks</li>
            </ul>
          </div>
          <Link 
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-upepo-blue to-upepo-purple text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-upepo-blue/10 via-upepo-purple/10 to-upepo-orange/10 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-upepo-blue hover:text-upepo-purple transition-colors mb-6"
          >
            <FiArrowLeft /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Apply to Upepo Accelerator
          </h1>
          <p className="text-xl text-gray-600">
            3-4 month intensive program for startups ready to scale
          </p>
        </div>

        {/* Application Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-10">
          {/* Personal Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name (Primary Contact) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Company Information
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  One-line Description <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="companyDescription"
                  required
                  value={formData.companyDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="e.g., Airbnb for X, Uber for Y..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    name="websiteUrl"
                    required
                    value={formData.websiteUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                    placeholder="https://yourcompany.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Founded Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="month"
                    name="foundedDate"
                    required
                    value={formData.foundedDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Incorporation Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="incorporationStatus"
                  required
                  value={formData.incorporationStatus}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                >
                  <option value="">Select status...</option>
                  <option value="incorporated">Incorporated</option>
                  <option value="in-process">Incorporation in process</option>
                  <option value="not-incorporated">Not yet incorporated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product & Traction */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Product & Traction
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="productDescription"
                  required
                  value={formData.productDescription}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Describe your product/service in detail..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Traction <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="currentTraction"
                  required
                  value={formData.currentTraction}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Tell us about your growth, milestones, achievements..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Revenue (USD)
                  </label>
                  <input
                    type="text"
                    name="monthlyRevenue"
                    value={formData.monthlyRevenue}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                    placeholder="$0 if pre-revenue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Users/Customers
                  </label>
                  <input
                    type="text"
                    name="totalUsers"
                    value={formData.totalUsers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                    placeholder="e.g., 1,000 users"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Metrics <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="keyMetrics"
                  required
                  value={formData.keyMetrics}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Growth rate, retention, engagement, etc."
                />
              </div>
            </div>
          </div>

          {/* Market & Competition */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Market & Competition
            </h2>
            <div className="space-y-6">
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Who are your customers? Market size?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Main Competitors <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="competitors"
                  required
                  value={formData.competitors}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="List 3-5 main competitors..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unique Value Proposition <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="uniqueValue"
                  required
                  value={formData.uniqueValue}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="What makes you different/better?"
                />
              </div>
            </div>
          </div>

          {/* Team */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Team
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Team Size <span className="text-red-500">*</span>
                </label>
                <select
                  name="teamSize"
                  required
                  value={formData.teamSize}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                >
                  <option value="">Select size...</option>
                  <option value="1-2">1-2 people</option>
                  <option value="3-5">3-5 people</option>
                  <option value="6-10">6-10 people</option>
                  <option value="10+">10+ people</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Founders Background <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="foundersBackground"
                  required
                  value={formData.foundersBackground}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Tell us about each founder's background, expertise, and previous experience..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Key Team Members
                </label>
                <textarea
                  name="keyTeamMembers"
                  value={formData.keyTeamMembers}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Other key team members and their roles..."
                />
              </div>
            </div>
          </div>

          {/* Funding & Goals */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Funding & Goals
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Funding <span className="text-red-500">*</span>
                </label>
                <select
                  name="previousFunding"
                  required
                  value={formData.previousFunding}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                >
                  <option value="">Select...</option>
                  <option value="none">No funding yet</option>
                  <option value="bootstrapped">Bootstrapped</option>
                  <option value="friends-family">Friends & Family</option>
                  <option value="angel">Angel Investment</option>
                  <option value="seed">Seed Round</option>
                  <option value="series-a">Series A+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Funding to Date (USD)
                </label>
                <input
                  type="text"
                  name="fundingToDate"
                  value={formData.fundingToDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="$0 if none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Goal for the Accelerator <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="primaryGoal"
                  required
                  value={formData.primaryGoal}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="What do you hope to achieve in the next 3-4 months?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specific 3-Month Goals <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="threeMonthGoals"
                  required
                  value={formData.threeMonthGoals}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="List 3-5 concrete, measurable goals..."
                />
              </div>
            </div>
          </div>

          {/* Supporting Materials */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-upepo-blue">
              Supporting Materials
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pitch Deck URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  name="pitchDeckUrl"
                  required
                  value={formData.pitchDeckUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="Google Drive, Dropbox, or Docsend link"
                />
                <p className="text-sm text-gray-500 mt-1">Please ensure the link is publicly accessible</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Demo Video URL
                </label>
                <input
                  type="url"
                  name="demoVideoUrl"
                  value={formData.demoVideoUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  placeholder="YouTube, Vimeo, or Loom link"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-upepo-blue focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-upepo-blue via-upepo-purple to-upepo-orange text-white py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Submit Application
            </button>
            <div className="mt-4">
              <DataNotice />
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
