'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  PlusCircle, Sparkles, Pencil, Trash2, Globe, Archive,
  X, Check, ChevronDown, ChevronUp, ExternalLink, ImageIcon, Upload,
} from 'lucide-react'

type TabType = 'posts' | 'generate'
type PostStatus = 'draft' | 'published'

interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  featured_image: string | null
  author: string
  status: PostStatus
  meta_title: string | null
  meta_description: string | null
  tags: string[]
  raw_content: string | null
  created_at: string
  updated_at: string
  published_at: string | null
}

interface PostForm {
  title: string
  slug: string
  content: string
  excerpt: string
  featured_image: string
  author: string
  status: PostStatus
  meta_title: string
  meta_description: string
  tags: string
}

const emptyPost: PostForm = {
  title: '', slug: '', content: '', excerpt: '', featured_image: '',
  author: 'Seagull Inflatables Team', status: 'draft',
  meta_title: '', meta_description: '', tags: '',
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function tagsToString(tags: unknown) {
  if (!tags) return ''
  if (Array.isArray(tags)) return tags.join(', ')
  return String(tags)
}

function stringToTags(str: string) {
  return str.split(',').map(t => t.trim()).filter(Boolean)
}

// ── Status badge ──────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: PostStatus }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
      status === 'published'
        ? 'bg-green-100 text-green-700'
        : 'bg-amber-100 text-amber-700'
    }`}>
      {status === 'published' ? 'Published' : 'Draft'}
    </span>
  )
}

// ── Image upload field ────────────────────────────────────────────────────────

function ImageUploadField({
  value,
  onChange,
}: {
  value: string
  onChange: (url: string) => void
}) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setUploadError(null)
    const fd = new FormData()
    fd.append('file', file)
    try {
      const res = await fetch('/api/admin/blog/upload', { method: 'POST', body: fd })
      const json = await res.json()
      if (!res.ok) setUploadError(json.error ?? 'Upload failed.')
      else onChange(json.url)
    } catch (err: any) {
      setUploadError(err.message ?? 'Upload failed.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="md:col-span-2">
      <label className="block text-sm font-medium text-gray-700 mb-1">Featured Image</label>
      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Featured" className="w-full h-44 object-cover" />
          <div className="absolute top-2 right-2 flex gap-2">
            <label className="flex items-center gap-1 bg-black/60 hover:bg-black/80 text-white text-xs font-medium px-2.5 py-1.5 rounded cursor-pointer transition-colors">
              <Upload size={12} /> {uploading ? 'Uploading…' : 'Replace'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
            </label>
            <button
              type="button"
              onClick={() => onChange('')}
              className="bg-black/60 hover:bg-black/80 text-white rounded px-2.5 py-1.5 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      ) : (
        <label className={`flex flex-col items-center justify-center w-full h-36 border-2 border-dashed rounded-lg transition-colors cursor-pointer ${
          uploading
            ? 'border-brand-navy/40 bg-brand-navy/5'
            : 'border-gray-300 hover:border-brand-navy/50 hover:bg-gray-50'
        }`}>
          <div className="flex flex-col items-center gap-1.5 text-gray-400 pointer-events-none">
            {uploading
              ? <div className="w-5 h-5 border-2 border-brand-navy/40 border-t-brand-navy rounded-full animate-spin" />
              : <ImageIcon size={24} />}
            <span className="text-xs font-medium">{uploading ? 'Uploading…' : 'Click to upload image'}</span>
            <span className="text-xs text-gray-300">JPG, PNG, WebP · max 5 MB</span>
          </div>
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
      )}
      {uploadError && <p className="text-xs text-red-500 mt-1">{uploadError}</p>}
    </div>
  )
}

// ── Post form (create / edit) ─────────────────────────────────────────────────

function PostFormPanel({
  form,
  setForm,
  onSubmit,
  onCancel,
  saving,
  error,
  isEdit,
}: {
  form: PostForm
  setForm: React.Dispatch<React.SetStateAction<PostForm>>
  onSubmit: (e: React.FormEvent) => void
  onCancel: () => void
  saving: boolean
  error: string | null
  isEdit: boolean
}) {
  const field = (key: keyof PostForm) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(p => ({ ...p, [key]: e.target.value })),
  })

  return (
    <form onSubmit={onSubmit} className="bg-white border border-gray-200 rounded-xl p-6 mb-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">{isEdit ? 'Edit Post' : 'New Post'}</h2>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input required {...field('title')}
            onChange={e => setForm(p => ({ ...p, title: e.target.value, slug: p.slug || slugify(e.target.value) }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
          <input required {...field('slug')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy font-mono" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
          <input {...field('author')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select {...field('status')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy bg-white">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
          <input {...field('tags')} placeholder="Life Rafts, Safety, Caribbean" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <ImageUploadField
          value={form.featured_image}
          onChange={(url) => setForm(p => ({ ...p, featured_image: url }))}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
        <textarea {...field('excerpt')} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy resize-none" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Content (Markdown) *</label>
        <textarea required {...field('content')} rows={18}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-navy resize-y" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title <span className="font-normal text-gray-400">(under 60 chars)</span></label>
          <input {...field('meta_title')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
          <p className="text-xs text-gray-400 mt-1">{form.meta_title.length}/60</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description <span className="font-normal text-gray-400">(under 160 chars)</span></label>
          <input {...field('meta_description')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
          <p className="text-xs text-gray-400 mt-1">{form.meta_description.length}/160</p>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving}
          className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60">
          <Check size={15} /> {saving ? 'Saving…' : isEdit ? 'Update Post' : 'Save Post'}
        </button>
        <button type="button" onClick={onCancel}
          className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function BlogPage() {
  const [activeTab, setActiveTab] = useState<TabType>('posts')
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loadingPosts, setLoadingPosts] = useState(true)

  // Posts tab
  const [showNewForm, setShowNewForm] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [postForm, setPostForm] = useState<PostForm>(emptyPost)
  const [savingPost, setSavingPost] = useState(false)
  const [postError, setPostError] = useState<string | null>(null)

  // Generate tab
  const [genTitle, setGenTitle] = useState('')
  const [genRawContent, setGenRawContent] = useState('')
  const [genKeywords, setGenKeywords] = useState('')
  const [generating, setGenerating] = useState(false)
  const [genError, setGenError] = useState<string | null>(null)
  const [generatedForm, setGeneratedForm] = useState<PostForm | null>(null)
  const [savingGenerated, setSavingGenerated] = useState(false)
  const [saveGenError, setSaveGenError] = useState<string | null>(null)
  const [showGenPreview, setShowGenPreview] = useState(false)

  const fetchPosts = useCallback(async () => {
    setLoadingPosts(true)
    const res = await fetch('/api/admin/blog/posts')
    if (res.ok) setPosts(await res.json())
    setLoadingPosts(false)
  }, [])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  // ── Posts tab handlers ──────────────────────────────────────────────────────

  function openNew() {
    setEditingPost(null)
    setPostForm(emptyPost)
    setPostError(null)
    setShowNewForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openEdit(post: BlogPost) {
    setShowNewForm(false)
    setEditingPost(post)
    setPostForm({
      title:           post.title,
      slug:            post.slug,
      content:         post.content,
      excerpt:         post.excerpt ?? '',
      featured_image:  post.featured_image ?? '',
      author:          post.author,
      status:          post.status,
      meta_title:      post.meta_title ?? '',
      meta_description: post.meta_description ?? '',
      tags:            tagsToString(post.tags),
    })
    setPostError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelPostForm() {
    setShowNewForm(false)
    setEditingPost(null)
    setPostForm(emptyPost)
    setPostError(null)
  }

  async function handleSavePost(e: React.FormEvent) {
    e.preventDefault()
    setSavingPost(true)
    setPostError(null)

    const payload = {
      ...postForm,
      tags: stringToTags(postForm.tags),
      excerpt:         postForm.excerpt || null,
      featured_image:  postForm.featured_image || null,
      meta_title:      postForm.meta_title || null,
      meta_description: postForm.meta_description || null,
    }

    const method = editingPost ? 'PATCH' : 'POST'
    const body = editingPost ? { ...payload, id: editingPost.id } : payload
    const res = await fetch('/api/admin/blog/posts', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const json = await res.json()

    if (!res.ok) {
      setPostError(json.error ?? 'Save failed.')
      setSavingPost(false)
      return
    }

    setSavingPost(false)
    cancelPostForm()
    fetchPosts()
  }

  async function handleToggleStatus(post: BlogPost) {
    const newStatus = post.status === 'published' ? 'draft' : 'published'
    await fetch('/api/admin/blog/posts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: post.id, status: newStatus }),
    })
    fetchPosts()
  }

  async function handleDelete(post: BlogPost) {
    if (!confirm(`Delete "${post.title}"? This cannot be undone.`)) return
    await fetch('/api/admin/blog/posts', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: post.id }),
    })
    fetchPosts()
  }

  // ── Generate tab handlers ───────────────────────────────────────────────────

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    setGenerating(true)
    setGenError(null)
    setGeneratedForm(null)
    setShowGenPreview(false)

    let res: Response
    let json: any

    try {
      res = await fetch('/api/admin/blog/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: genTitle, rawContent: genRawContent, keywords: genKeywords }),
      })
      json = await res.json()
    } catch (err: any) {
      setGenError(`Network error: ${err.message ?? 'Could not reach the server.'}`)
      setGenerating(false)
      return
    }

    if (!res.ok) {
      setGenError(json?.error ?? `Server error (${res.status}). Please try again.`)
      setGenerating(false)
      return
    }

    try {
      setGeneratedForm({
        title:            json.title ?? genTitle,
        slug:             json.slug ?? slugify(genTitle),
        content:          json.content ?? '',
        excerpt:          json.excerpt ?? '',
        featured_image:   '',
        author:           'Seagull Inflatables Team',
        status:           'draft',
        meta_title:       json.meta_title ?? '',
        meta_description: json.meta_description ?? '',
        tags:             tagsToString(json.tags),
      })
      setTimeout(() => {
        document.getElementById('gen-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    } catch (err: any) {
      setGenError(`Failed to display result: ${err.message}`)
    }
    setGenerating(false)
  }

  async function handleSaveGenerated(status: PostStatus) {
    if (!generatedForm) return
    setSavingGenerated(true)
    setSaveGenError(null)

    const payload = {
      ...generatedForm,
      status,
      tags: stringToTags(generatedForm.tags),
      excerpt:         generatedForm.excerpt || null,
      featured_image:  generatedForm.featured_image || null,
      meta_title:      generatedForm.meta_title || null,
      meta_description: generatedForm.meta_description || null,
      raw_content:     genRawContent,
    }

    const res = await fetch('/api/admin/blog/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const json = await res.json()

    if (!res.ok) {
      setSaveGenError(json.error ?? 'Save failed.')
      setSavingGenerated(false)
      return
    }

    // Reset generate form
    setGenTitle('')
    setGenRawContent('')
    setGenKeywords('')
    setGeneratedForm(null)
    setSavingGenerated(false)

    // Switch to posts tab to see it
    setActiveTab('posts')
    fetchPosts()
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  const draftCount = posts.filter(p => p.status === 'draft').length
  const publishedCount = posts.filter(p => p.status === 'published').length

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-display text-gray-900">Blog</h1>
        <p className="text-sm text-gray-500 mt-1">
          {publishedCount} published · {draftCount} draft{draftCount !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
            activeTab === 'posts'
              ? 'border-brand-navy text-brand-navy'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setActiveTab('generate')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
            activeTab === 'generate'
              ? 'border-brand-navy text-brand-navy'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          <Sparkles size={14} /> Generate
        </button>
      </div>

      {/* ── POSTS TAB ───────────────────────────────────────────────────────── */}
      {activeTab === 'posts' && (
        <div>
          <div className="flex justify-end mb-4">
            <button
              onClick={openNew}
              className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <PlusCircle size={15} /> New Post
            </button>
          </div>

          {(showNewForm || editingPost) && (
            <PostFormPanel
              form={postForm}
              setForm={setPostForm}
              onSubmit={handleSavePost}
              onCancel={cancelPostForm}
              saving={savingPost}
              error={postError}
              isEdit={!!editingPost}
            />
          )}

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {loadingPosts ? (
              <p className="text-sm text-gray-400 p-8 text-center">Loading posts…</p>
            ) : posts.length === 0 ? (
              <p className="text-sm text-gray-400 p-8 text-center">
                No posts yet. Use the <strong>Generate</strong> tab to create your first post, or click New Post above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[640px]">
                  <thead className="border-b border-gray-100 bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Author</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {posts.map(post => (
                      <tr key={post.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900">{post.title}</p>
                          <p className="text-xs text-gray-400 font-mono mt-0.5">{post.slug}</p>
                        </td>
                        <td className="px-4 py-3"><StatusBadge status={post.status} /></td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{post.author}</td>
                        <td className="px-4 py-3 text-gray-400 text-xs">
                          {new Date(post.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-3">
                            {post.status === 'published' && (
                              <a
                                href={`/blog/${post.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-brand-navy hover:text-brand-navy-dark font-medium"
                              >
                                <ExternalLink size={12} /> View
                              </a>
                            )}
                            <button
                              onClick={() => openEdit(post)}
                              className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                            >
                              <Pencil size={12} /> Edit
                            </button>
                            <button
                              onClick={() => handleToggleStatus(post)}
                              className={`flex items-center gap-1 font-medium ${
                                post.status === 'published'
                                  ? 'text-amber-600 hover:text-amber-800'
                                  : 'text-green-600 hover:text-green-800'
                              }`}
                            >
                              {post.status === 'published'
                                ? <><Archive size={12} /> Unpublish</>
                                : <><Globe size={12} /> Publish</>
                              }
                            </button>
                            <button
                              onClick={() => handleDelete(post)}
                              className="flex items-center gap-1 text-red-500 hover:text-red-700 font-medium"
                            >
                              <Trash2 size={12} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── GENERATE TAB ────────────────────────────────────────────────────── */}
      {activeTab === 'generate' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-1">Generate a Blog Post</h2>
            <p className="text-sm text-gray-500 mb-5">
              Paste your notes, bullet points, or raw content below. Claude will write a full, SEO-optimised blog post for you to review and edit before publishing.
            </p>

            <form onSubmit={handleGenerate} className="space-y-4">
              {genError && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{genError}</p>}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Post Title *</label>
                <input
                  required
                  value={genTitle}
                  onChange={e => setGenTitle(e.target.value)}
                  placeholder="e.g. Why Life Raft Servicing Matters for Caribbean Sailors"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Keywords <span className="font-normal text-gray-400">— optional, comma separated</span>
                </label>
                <input
                  value={genKeywords}
                  onChange={e => setGenKeywords(e.target.value)}
                  placeholder="life raft service Antigua, marine safety Caribbean"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Raw Content / Notes *{' '}
                  <span className="font-normal text-gray-400">
                    — paste bullet points, key facts, talking points, or anything you want covered
                  </span>
                </label>
                <textarea
                  required
                  value={genRawContent}
                  onChange={e => setGenRawContent(e.target.value)}
                  rows={12}
                  placeholder={`Example:\n- Life rafts must be serviced every 1-3 years depending on manufacturer\n- SOLAS regulations require certification for commercial vessels\n- Common issues found during inspection: expired flares, degraded inflation mechanism\n- We service all major brands: Zodiac, Viking, Survitec, RFD\n- Located at Falmouth Harbour Marina`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-navy resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={generating}
                className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Sparkles size={15} />
                {generating ? 'Generating — this takes ~15 seconds…' : 'Generate Blog Post'}
              </button>
            </form>
          </div>

          {/* Generated result */}
          {generatedForm && (
            <div id="gen-result" className="bg-white rounded-xl border-2 border-brand-navy/20 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">Review &amp; Edit Generated Post</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Edit any field before saving. The post will not publish automatically.</p>
                </div>
                <button
                  onClick={() => setShowGenPreview(v => !v)}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
                >
                  {showGenPreview ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  {showGenPreview ? 'Hide preview' : 'Show preview'}
                </button>
              </div>

              {saveGenError && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{saveGenError}</p>}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    value={generatedForm.title}
                    onChange={e => setGeneratedForm(p => p ? { ...p, title: e.target.value } : p)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                  <input
                    value={generatedForm.slug}
                    onChange={e => setGeneratedForm(p => p ? { ...p, slug: e.target.value } : p)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                  <input
                    value={generatedForm.tags}
                    onChange={e => setGeneratedForm(p => p ? { ...p, tags: e.target.value } : p)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                  <input
                    value={generatedForm.meta_title}
                    onChange={e => setGeneratedForm(p => p ? { ...p, meta_title: e.target.value } : p)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                  <input
                    value={generatedForm.meta_description}
                    onChange={e => setGeneratedForm(p => p ? { ...p, meta_description: e.target.value } : p)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1">
                <ImageUploadField
                  value={generatedForm.featured_image}
                  onChange={(url) => setGeneratedForm(p => p ? { ...p, featured_image: url } : p)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
                <textarea
                  value={generatedForm.excerpt}
                  onChange={e => setGeneratedForm(p => p ? { ...p, excerpt: e.target.value } : p)}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content (Markdown)</label>
                <textarea
                  value={generatedForm.content}
                  onChange={e => setGeneratedForm(p => p ? { ...p, content: e.target.value } : p)}
                  rows={20}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-navy resize-y"
                />
              </div>

              {showGenPreview && (
                <div className="bg-gray-50 rounded-lg p-5 prose prose-sm max-w-none border border-gray-200">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">Preview (raw markdown)</h3>
                  <pre className="whitespace-pre-wrap text-xs text-gray-700 font-mono">{generatedForm.content}</pre>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => handleSaveGenerated('draft')}
                  disabled={savingGenerated}
                  className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60"
                >
                  <Check size={15} /> {savingGenerated ? 'Saving…' : 'Save as Draft'}
                </button>
                <button
                  onClick={() => handleSaveGenerated('published')}
                  disabled={savingGenerated}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors disabled:opacity-60"
                >
                  <Globe size={15} /> {savingGenerated ? 'Publishing…' : 'Publish Now'}
                </button>
                <button
                  onClick={() => setGeneratedForm(null)}
                  className="text-sm font-medium text-gray-500 hover:text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
                >
                  Discard
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
