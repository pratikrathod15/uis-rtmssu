'use client'
import Image from "next/image"
import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

interface NavItem {
  label: string
  href?: string
  submenu?: { label: string; href: string }[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    submenu: [
      { label: 'Institution Overview', href: '/about' },
      { label: 'Mission & Vision', href: '/mission' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'History', href: '/history' },
      { label: 'Achievements', href: '/achievements' },
      { label: 'Awards', href: '/awards' },
      { label: 'Faculty', href: '/faculty' },
      { label: 'Infrastructure', href: '/infrastructure' },
      { label: 'Career Support', href: '/career' },
      { label: 'Certifications', href: '/certifications' },
    ],
  },
  {
    label: 'Skill Schools',
    submenu: [
      { label: 'Web Development', href: '/web-development' },
      { label: 'Data Science', href: '/data-science' },
      { label: 'Cloud Computing', href: '/cloud-computing' },
      { label: 'AI & Machine Learning', href: '/ai-ml' },
      { label: 'Mobile Development', href: '/mobile' },
      { label: 'Cybersecurity', href: '/cybersecurity' },
    ],
  },
  { label: 'Programs', href: '/programs' },
  {
    label: 'Student Corner',
    submenu: [
      { label: 'Admissions', href: '/admissions' },
      { label: 'Scholarships', href: '/scholarships' },
      { label: 'Student Life', href: '/student-life' },
      { label: 'Events', href: '/events' },
      { label: 'Alumni', href: '/alumni' },
      { label: 'Student Portal', href: '/portal' },
      { label: 'Placements', href: '/placements' },
      { label: 'Internships', href: '/internships' },
      { label: 'Club Activities', href: '/clubs' },
      { label: 'Accommodation', href: '/accommodation' },
      { label: 'Library', href: '/library' },
      { label: 'Counseling', href: '/counseling' },
      { label: 'Grievance Redressal', href: '/grievance' },
    ],
  },
  {
    label: 'Centres',
    submenu: [
      { label: 'Centre 1', href: '/centre-1' },
      { label: 'Centre 2', href: '/centre-2' },
      { label: 'Centre 3', href: '/centre-3' },
      { label: 'Centre 4', href: '/centre-4' },
      { label: 'Centre 5', href: '/centre-5' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}

          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="RT-MSSU Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <span className="text-gray-800 font-semibold text-xl">
              RTMSSU
            </span>
          </Link>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveDropdown(
                      activeDropdown === item.label ? null : item.label
                    )
                  }}
                  className="text-gray-800 px-3 py-2 text-sm font-medium hover:bg-gray-100 rounded-md transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {item.submenu && <ChevronDown size={16} />}
                </button>

                {/* DROPDOWN */}
                {item.submenu && activeDropdown === item.label && (
                  <div className="absolute left-0 top-full w-56 bg-white text-foreground rounded-md shadow-lg py-2 z-50">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
