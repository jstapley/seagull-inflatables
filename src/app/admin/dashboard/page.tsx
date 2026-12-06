import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { Users, Anchor, FileText, CheckCircle, ClipboardList } from 'lucide-react'

const SR_STATUSES = ['submitted', 'pending', 'in_progress', 'completed', 'delivered'] as const
const SR_LABELS: Record<string, string> = {
  submitted: 'Submitted', pending: 'Pending', in_progress: 'In Progress',
  completed: 'Completed', delivered: 'Delivered',
}
const SR_COLORS: Record<string, { dot: string; badge: string }> = {
  submitted:   { dot: 'bg-blue-500',   badge: 'bg-blue-50   text-blue-700'   },
  pending:     { dot: 'bg-amber-500',  badge: 'bg-amber-50  text-amber-700'  },
  in_progress: { dot: 'bg-purple-500', badge: 'bg-purple-50 text-purple-700' },
  completed:   { dot: 'bg-green-500',  badge: 'bg-green-50  text-green-700'  },
  delivered:   { dot: 'bg-teal-500',   badge: 'bg-teal-50   text-teal-700'   },
}

async function getStats() {
  try {
    const supabase = await createClient()
    const admin = createServiceClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    )
    const [
      { count: customers },
      { count: vessels },
      { count: drafts },
      { count: published },
      { data: srRows },
    ] = await Promise.all([
      supabase.from('customers').select('*', { count: 'exact', head: true }),
      supabase.from('vessels').select('*', { count: 'exact', head: true }),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'draft'),
      supabase.from('blog_posts').select('*', { count: 'exact', head: true }).eq('status', 'published'),
      admin.from('service_requests').select('status'),
    ])

    const srCounts: Record<string, number> = Object.fromEntries(SR_STATUSES.map(s => [s, 0]))
    for (const row of (srRows ?? []) as { status: string }[]) {
      if (row.status in srCounts) srCounts[row.status]++
    }

    return {
      customers: customers ?? 0, vessels: vessels ?? 0,
      drafts: drafts ?? 0, published: published ?? 0,
      srCounts, srTotal: (srRows ?? []).length,
    }
  } catch {
    return {
      customers: 0, vessels: 0, drafts: 0, published: 0,
      srCounts: Object.fromEntries(SR_STATUSES.map(s => [s, 0])), srTotal: 0,
    }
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

  const unresolved = (stats.srCounts['submitted'] ?? 0) + (stats.srCounts['pending'] ?? 0) + (stats.srCounts['in_progress'] ?? 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-display text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome to the Seagull Inflatables admin portal.</p>
      </div>

      {/* Top stat cards */}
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

      {/* Service request summary */}
      <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <ClipboardList size={18} className="text-gray-400" />
            <h2 className="text-base font-semibold text-gray-800">Service Requests</h2>
            <span className="text-sm text-gray-400">— {stats.srTotal} total</span>
          </div>
          <div className="flex items-center gap-3">
            {unresolved > 0 && (
              <span className="text-xs font-semibold bg-brand-red/10 text-brand-red px-2.5 py-1 rounded-full">
                {unresolved} unresolved
              </span>
            )}
            <Link href="/admin/service-requests"
              className="text-xs font-medium text-brand-navy hover:text-brand-red transition-colors">
              View all →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {SR_STATUSES.map(status => {
            const count = stats.srCounts[status] ?? 0
            const { dot, badge } = SR_COLORS[status]
            return (
              <Link
                key={status}
                href={`/admin/service-requests?status=${status}`}
                className="flex flex-col gap-2 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dot}`} />
                  <span className="text-xs text-gray-500 font-medium">{SR_LABELS[status]}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <span className={`self-start text-xs font-medium px-2 py-0.5 rounded-full ${badge}`}>
                  {count === 1 ? 'request' : 'requests'}
                </span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-5 bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Quick Links</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/service-requests', label: 'Service Requests' },
            { href: '/admin/customers',         label: 'Customers' },
            { href: '/admin/vessels',           label: 'Vessels' },
            { href: '/admin/blog',              label: 'Blog' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-navy text-white text-sm font-medium hover:bg-brand-navy-dark transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
