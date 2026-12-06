import { createClient } from '@supabase/supabase-js'
import { NextRequest } from 'next/server'
import { sendNoteEmail } from '@/lib/email'

const SERVICE_TYPES: Record<string, string> = {
  tender_inflatables: 'Tender Work & Inflatables',
  lsa:                'Life-Saving Appliances (LSA)',
  fire_suppression:   'Portable & Fixed Fire Suppression Systems',
  other:              'Other',
}

const STATUS_LABELS: Record<string, string> = {
  submitted:   'Submitted',
  pending:     'Pending',
  in_progress: 'In Progress',
  completed:   'Completed',
  delivered:   'Delivered',
}

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

export async function GET(request: NextRequest) {
  const supabase = getSupabase()
  const { searchParams } = new URL(request.url)
  const request_id = searchParams.get('request_id')
  if (!request_id) return Response.json({ error: 'request_id is required' }, { status: 400 })

  const { data, error } = await supabase
    .from('service_request_notes')
    .select('*')
    .eq('service_request_id', request_id)
    .order('created_at', { ascending: true })

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase()
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { request_id, note, author, notify_customer } = body as {
    request_id: string
    note: string
    author?: string
    notify_customer?: boolean
  }

  if (!request_id) return Response.json({ error: 'request_id is required' }, { status: 400 })
  if (!note?.trim()) return Response.json({ error: 'note is required' }, { status: 400 })

  const { data: inserted, error: insertError } = await supabase
    .from('service_request_notes')
    .insert({
      service_request_id: request_id,
      note:   note.trim(),
      author: author?.trim() || 'Admin',
    })
    .select()
    .single()

  if (insertError) return Response.json({ error: insertError.message }, { status: 500 })

  // Notify customer if requested
  if (notify_customer) {
    const { data: sr } = await supabase
      .from('service_requests')
      .select('contact_name, contact_email, service_type, status')
      .eq('id', request_id)
      .single()

    if (sr?.contact_email) {
      await sendNoteEmail({
        to:               sr.contact_email,
        contactName:      sr.contact_name,
        serviceTypeLabel: SERVICE_TYPES[sr.service_type] ?? sr.service_type,
        note:             note.trim(),
        status:           STATUS_LABELS[sr.status] ?? sr.status,
      })
    }
  }

  return Response.json(inserted, { status: 201 })
}
