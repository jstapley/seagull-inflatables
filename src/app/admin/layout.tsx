'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  LayoutDashboard,
  Users,
  Anchor,
  FileText,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

const navItems = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/customers', icon: Users,            label: 'Customers' },
  { href: '/admin/vessels',   icon: Anchor,           label: 'Vessels' },
  { href: '/admin/blog',      icon: FileText,         label: 'Blog' },
]

function NavContent({
  userEmail,
  onLogout,
  onClose,
}: {
  userEmail: string
  onLogout: () => void
  onClose?: () => void
}) {
  const pathname = usePathname()

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/')

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Image
            src="/images/seagull-logo.gif"
            alt="Seagull Inflatables"
            width={36}
            height={36}
            unoptimized
            className="w-9 h-9 flex-shrink-0"
          />
          <div>
            <p className="text-white font-bold text-sm leading-tight tracking-wide">
              SEAGULL INFLATABLES
            </p>
            <p className="text-white/40 text-xs">Admin Portal</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-brand-red/20 text-brand-red'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <item.icon size={17} className="flex-shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        {userEmail && (
          <div className="px-3 py-2.5">
            <p className="text-white/40 text-xs truncate">{userEmail}</p>
          </div>
        )}
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        >
          <ExternalLink size={17} className="flex-shrink-0" />
          View Site
        </Link>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        >
          <LogOut size={17} className="flex-shrink-0" />
          Logout
        </button>
      </div>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [userEmail, setUserEmail] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session && pathname !== '/admin/login') {
        router.push('/admin/login')
        return
      }
      if (session?.user?.email) setUserEmail(session.user.email)
    }
    checkAuth()
  }, [pathname])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  if (pathname === '/admin/login') return <>{children}</>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 flex-shrink-0 bg-brand-navy min-h-screen sticky top-0 h-screen">
        <NavContent userEmail={userEmail} onLogout={handleLogout} />
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-brand-navy flex items-center justify-between px-4 py-3 shadow-md">
        <div className="flex items-center gap-2">
          <Image
            src="/images/seagull-logo.gif"
            alt="Seagull Inflatables"
            width={28}
            height={28}
            unoptimized
            className="w-7 h-7"
          />
          <p className="text-white font-bold text-sm tracking-wide">SEAGULL INFLATABLES</p>
        </div>
        <button onClick={() => setMobileOpen(true)} className="text-white p-1">
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-brand-navy flex flex-col h-full shadow-xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <p className="text-white font-bold text-sm tracking-wide">SEAGULL INFLATABLES</p>
              <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavContent
                userEmail={userEmail}
                onLogout={handleLogout}
                onClose={() => setMobileOpen(false)}
              />
            </div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 lg:pt-0 pt-14 p-6 lg:p-8">{children}</main>
    </div>
  )
}
