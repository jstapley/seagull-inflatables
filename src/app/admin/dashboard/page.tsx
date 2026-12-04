import { createClient } from '@/lib/supabase/server'
import { Users, Anchor, FileText, CheckCircle } from 'lucide-react'

async function getStats() {
  try {
    const supabase = await createClient()
    const [
      { count: customers },
      { count: vessels },
      { count: drafts },
      { count: published },
    ] = await Promise.all([
      supabase.from('customers').select('*', { count: 'exact', head: true }),
      supabase.from('vessels').select('*', { count: 'exact', head: true }),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'draft'),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    ])
    return { customers: customers ?? 0, vessels: vessels ?? 0, drafts: drafts ?? 0, published: published ?? 0 }
  } catch {
    return { customers: 0, vessels: 0, drafts: 0, published: 0 }
  }
}

export default async function DashboardPage() {
  const stats = await getStats()

  const cards = [
    { label: 'Customers',         value: stats.customers, icon: Users,       color: 'text-blue-600',  bg: 'bg-blue-50'  },
    { label: 'Vessels',           value: stats.vessels,   icon: Anchor,      color: 'text-teal-600',  bg: 'bg-teal-50'  },
    { label: 'Blog Drafts',       value: stats.drafts,    icon: FileText,    color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Published Posts',   value: stats.published, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-display text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome to the Seagull Inflatables admin portal.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-gray-500">{card.label}</p>
              <div className={`${card.bg} ${card.color} p-2 rounded-lg`}>
                <card.icon size={18} />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Quick Links</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/customers', label: 'Manage Customers' },
            { href: '/admin/vessels',   label: 'Manage Vessels' },
            { href: '/admin/blog',      label: 'Manage Blog' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-navy text-white text-sm font-medium hover:bg-brand-navy-dark transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
