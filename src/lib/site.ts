// Where Upepo Ventures messages and applications go, and where the incubator lives.
export const CONTACT_EMAIL = 'upepoecosystem@gmail.com'
export const KIOTA_URL = 'https://upepo-kiota.immaxliza.workers.dev'

/**
 * The site has no backend that stores submissions, so forms open the visitor's
 * own email app with the message filled in, addressed to CONTACT_EMAIL. Nothing
 * is sent until they press Send there.
 */
export function openEmail(subject: string, fields: [string, string][]) {
  const body = fields
    .filter(([, value]) => value.trim() !== '')
    .map(([label, value]) => `${label}:\n${value.trim()}`)
    .join('\n\n')
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
