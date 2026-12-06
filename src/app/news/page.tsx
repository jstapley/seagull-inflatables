import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Calendar, Tag } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'News' }

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
)

export default async function NewsPage() {
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('id, title, slug, excerpt, tags, author, featured_image, published_at, created_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false, nullsFirst: false })

  const articles = posts ?? []

  return (
    <>
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            News
          </h1>
          <p className="text-white/60 mt-3">
            Updates, tips, and insights from Seagull Inflatables
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {articles.length === 0 ? (
            <div className="text-center">
              <p className="text-gray-500 mb-6">No articles published yet.</p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-brand-red text-white font-semibold px-5 py-2.5 rounded-md hover:bg-brand-red-dark transition-colors text-sm"
              >
                Back to Home <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((post) => {
                const tags: string[] = Array.isArray(post.tags) ? post.tags : []
                const dateStr = post.published_at || post.created_at
                const displayDate = dateStr
                  ? new Date(dateStr).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : null

                return (
                  <article
                    key={post.id}
                    className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col"
                  >
                    {post.featured_image && (
                      <Link href={`/blog/${post.slug}`} className="block relative h-48 bg-gray-100 flex-shrink-0">
                        <Image
                          src={post.featured_image}
                          alt={post.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </Link>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 bg-brand-light text-brand-navy text-xs font-medium px-2 py-0.5 rounded-full"
                            >
                              <Tag size={9} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <h2 className="font-display text-lg font-bold text-brand-navy leading-snug mb-2">
                        {post.title}
                      </h2>

                      {post.excerpt && (
                        <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                          {post.excerpt}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                        {displayDate && (
                          <span className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Calendar size={11} />
                            {displayDate}
                          </span>
                        )}
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-brand-red hover:text-brand-red-dark font-semibold text-sm transition-colors ml-auto"
                        >
                          Read more <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
