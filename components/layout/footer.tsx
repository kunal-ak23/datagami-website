'use client'

import { mumbaiOfficeFullAddress } from '@/lib/data/office'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Instagram, Linkedin } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const programs = [
  { label: 'FinLEARN', href: '/services/education/finlearn' },
  { label: 'AAFM Programs', href: '/services/education/aafm' },
  { label: 'TechLEARN', href: '/services/education/techlearn' },
  { label: 'IBM ICE', href: '/services/education/ibm-ice' },
  { label: 'Cisco Networking Academy', href: '/services/education/cisco-networking-academy' },
  { label: 'Clinomic', href: '/services/education/clinomic' },
]

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/company/datagami', label: 'Datagami on LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/datagami_/', label: 'Datagami on Instagram' },
]

export function Footer() {
  const pathname = usePathname()

  // Hide footer on admin routes
  if (pathname.startsWith('/admin')) return null

  return (
    <footer className="bg-[#1A1A1A] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" aria-label="Datagami home" className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Image
                src="/images/logo/datagami-footer-font.png"
                alt="Datagami"
                width={1800}
                height={400}
                sizes="240px"
                className="h-auto w-60 max-w-full"
              />
            </Link>
            <p className="mt-3 font-semibold text-white">Lead Digital Technology</p>
            <p className="mt-2 text-sm text-gray-300">
              Empowering Institutions, Universities &amp; Businesses Through Technology,
              Partnerships &amp; Innovation
            </p>
            <div className="mt-4 flex space-x-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-gray-300 hover:text-brand transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-300 hover:text-brand transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Programs</h3>
            <ul className="space-y-2">
              {programs.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-300 hover:text-brand transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>
                <span className="block text-white font-medium">Email</span>
                <a
                  href="mailto:query@datagami.in"
                  className="hover:text-brand transition-colors"
                >
                  query@datagami.in
                </a>
              </p>
              <p>
                <span className="block text-white font-medium">Phone</span>
                <a href="tel:+919702934397" className="hover:text-brand transition-colors">
                  +91 97029 34397
                </a>
                {' / '}
                <a href="tel:+917738170621" className="hover:text-brand transition-colors">
                  +91 77381 70621
                </a>
              </p>
              <p>
                <span className="block text-white font-medium">Mumbai Office</span>
                {mumbaiOfficeFullAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-300 sm:text-left">
          <p>&copy; 2026 Datagami Technology Services Private Limited. All rights reserved.</p>
          <p className="mt-2">GST: 27AAHCD8847L1ZY</p>
        </div>
      </div>
    </footer>
  )
}
