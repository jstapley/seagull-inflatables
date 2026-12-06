import { createClient } from '@supabase/supabase-js'
import { NextRequest } from 'next/server'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

const VALID_SERVICE_TYPES = ['tender_inflatables', 'lsa', 'fire_suppression', 'other'] as const

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { contact_name, service_type, contact_email, contact_phone, vessel_name, description } = body as Record<string, string>

  if (!contact_name?.trim()) {
    return Response.json({ error: 'contact_name is required' }, { status: 400 })
  }
  if (!service_type || !VALID_SERVICE_TYPES.includes(service_type as typeof VALID_SERVICE_TYPES[number])) {
    return Response.json({ error: 'service_type is required and must be one of: tender_inflatables, lsa, fire_suppression, other' }, { status: 400 })
  }

  const supabase = getSupabase()

  const { data, error } = await supabase
    .from('service_requests')
    .insert({
      contact_name:  contact_name.trim(),
      service_type,
      contact_email: contact_email?.trim() || null,
      contact_phone: contact_phone?.trim() || null,
      vessel_name:   vessel_name?.trim()   || null,
      description:   description?.trim()   || null,
    })
    .select('id')
    .single()

  if (error) {
    console.error('[api/service-request] insert error:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json({ id: data.id }, { status: 201 })
}
