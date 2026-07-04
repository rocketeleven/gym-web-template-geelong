export const SITE = {
  name: 'SureFit Training',
  address: '3/172 Fyans Street, South Geelong, VIC 3220',
  phone: '0432 044 663',
  email: 'info@surefitpt.com.au',
  instagram: 'https://www.instagram.com/besurefit',
  facebook: 'https://www.facebook.com/besurefit/',
  directions:
    'https://www.google.com/maps/search/?api=1&query=3%2F172%20Fyans%20Street%20South%20Geelong%20VIC%203220',
}

const WHATSAPP_MESSAGE =
  'Hi SureFit, I found you through your website and I’m interested in joining the 20 days for $20 offer. I want to get fitter, stronger and learn more about your group training and personal training options.'

/**
 * WhatsApp deep link with the SureFit prefilled enquiry message.
 * Every major CTA on the page uses this link.
 */
export const WHATSAPP_LINK = `https://wa.me/61432044663?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Group Training', href: '#group-training' },
  { label: 'Personal Training', href: '#personal-training' },
  { label: 'Timetable', href: '#timetable' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
