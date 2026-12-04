import { createClient } from '@supabase/supabase-js'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}

export async function GET() {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function POST(request: Request) {
  const supabase = getSupabase()
  const body = await request.json()

  const { error, data } = await supabase
    .from('blog_posts')
    .insert({
      title:           body.title,
      slug:            body.slug,
      content:         body.content,
      excerpt:         body.excerpt || null,
      featured_image:  body.featured_image || null,
      author:          body.author || 'Seagull Inflatables Team',
      status:          body.status || 'draft',
      meta_title:      body.meta_title || null,
      meta_description: body.meta_description || null,
      tags:            Array.isArray(body.tags) ? body.tags : [],
      raw_content:     body.raw_content || null,
      published_at:    body.status === 'published' ? new Date().toISOString() : null,
    })
    .select()
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function PATCH(request: Request) {
  const supabase = getSupabase()
  const body = await request.json()
  const { id, ...updates } = body

  if (!id) return Response.json({ error: 'id is required' }, { status: 400 })

  // Set published_at when first publishing
  if (updates.status === 'published') {
    const { data: existing } = await supabase
      .from('blog_posts')
      .select('published_at')
      .eq('id', id)
      .single()
    if (!existing?.published_at) updates.published_at = new Date().toISOString()
  }
  if (updates.status === 'draft') updates.published_at = null

  const { data, error } = await supabase
    .from('blog_posts')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function DELETE(request: Request) {
  const supabase = getSupabase()
  const { id } = await request.json()
  if (!id) return Response.json({ error: 'id is required' }, { status: 400 })

  const { error } = await supabase.from('blog_posts').delete().eq('id', id)
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json({ ok: true })
}
