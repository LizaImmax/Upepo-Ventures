import { CONTACT_EMAIL } from '@/lib/site'

/** Plain-language note on what an application form collects and how ideas are kept confidential. */
export default function DataNotice({ dark = false }: { dark?: boolean }) {
  const text = dark ? 'text-gray-300' : 'text-gray-600'
  const box = dark ? 'bg-white/5 border-white/15' : 'bg-gray-50 border-gray-200'
  return (
    <div className={`rounded-lg border p-4 text-sm leading-relaxed ${box} ${text}`}>
      <p className="font-semibold mb-1">How we handle your application</p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>What we collect:</strong> only what you type here (your name, email and the details of your idea or startup).
          Submitting opens your own email app with the application filled in, addressed to {CONTACT_EMAIL}. Nothing is sent until you press Send.
        </li>
        <li>
          <strong>Who sees it:</strong> only the Upepo Ventures team, to review your application and reply to you.
          We don&apos;t share your idea outside the team, or use it for anything else, without your written permission.
        </li>
        <li>
          <strong>You keep your idea:</strong> applying gives Upepo no ownership of it, and no equity.
        </li>
        <li>
          <strong>Deleting it:</strong> email {CONTACT_EMAIL} at any time and we&apos;ll delete your application.
        </li>
      </ul>
    </div>
  )
}
