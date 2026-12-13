'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { KIOTA_URL } from '@/lib/site'

// The Upepo Incubator is now Upepo Kiota. Old links to this page send people there.
export default function IncubatorMoved() {
  const target = `${KIOTA_URL}/apply`
  useEffect(() => {
    const t = setTimeout(() => window.location.replace(target), 4000)
    return () => clearTimeout(t)
  }, [target])

  return (
    <div className="min-h-screen bg-gradient-to-br from-upepo-orange/10 via-upepo-purple/10 to-upepo-blue/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-10 md:p-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">The incubator is now Upepo Kiota</h1>
        <p className="text-lg text-gray-600 mb-8">
          Upepo&apos;s incubator runs as Upepo Kiota, its own programme in the Upepo ecosystem.
          Applications for incubation are made on the Kiota site. Taking you there now&hellip;
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={target}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-upepo-orange to-upepo-purple text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition-all"
          >
            Apply on Upepo Kiota <FiArrowRight />
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold hover:border-upepo-orange transition-all"
          >
            <FiArrowLeft /> Back to Upepo Ventures
          </Link>
        </div>
      </div>
    </div>
  )
}
