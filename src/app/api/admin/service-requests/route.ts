import { createClient } from '@supabase/supabase-js'
import { NextRequest } from 'next/server'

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
  const id = searchParams.get('id')

  if (id) {
    // Single request by id
    const { data, error } = await supabase
      .from('service_requests')
      .select(`
        *,
        customer:customers(id, name, email, phone),
        vessel:vessels(id, name, vessel_type)
      `)
      .eq('id', id)
      .single()

    if (error) return Response.json({ error: error.message }, { status: error.code === 'PGRST116' ? 404 : 500 })
    return Response.json(data)
  }

  // List all (optionally filtered by customer_id or vessel_id)
  const customerId = searchParams.get('customer_id')
  const vesselId   = searchParams.get('vessel_id')

  let query = supabase
    .from('service_requests')
    .select(`*, customer:customers(id, name), vessel:vessels(id, name)`)
    .order('created_at', { ascending: false })

  if (customerId) query = query.eq('customer_id', customerId)
  if (vesselId)   query = query.eq('vessel_id', vesselId)

  const { data, error } = await query

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function PATCH(request: NextRequest) {
  const supabase = getSupabase()
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { id, status, customer_id, vessel_id } = body as Record<string, string>
  if (!id) return Response.json({ error: 'id is required' }, { status: 400 })

  const updates: Record<string, unknown> = {}
  if (status      !== undefined) updates.status      = status      || null
  if (customer_id !== undefined) updates.customer_id = customer_id || null
  if (vessel_id   !== undefined) updates.vessel_id   = vessel_id   || null

  const { data, error } = await supabase
    .from('service_requests')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}
