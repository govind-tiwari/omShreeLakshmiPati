import { useEffect } from 'react'
import { blogDescription, blogHeading, blogPath, blogTitle, findBlog, postHtml, relatedBlogs, youTubeId } from '../utils/seo'

function headTag(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

export default function BlogPost({ db, slug }) {
  const blog = findBlog(db.blogs, slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    // Prerendered pages already carry these tags; this covers posts published after the last build.
    if (blog) {
      const path = blogPath(blog.slug)
      if (window.location.pathname !== path) window.history.replaceState({}, '', path + window.location.search + window.location.hash)
      // A post published after the build is first "not found" until the background refresh brings it.
      document.head.querySelector('meta[name="robots"]')?.remove()
      document.title = blogTitle(blog)
      headTag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }))
        .content = blogDescription(blog)
      headTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
        .href = (window.__OSL_SITE__ || window.location.origin) + path
    } else {
      headTag('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' }))
        .content = 'noindex'
    }
  }, [blog])

  if (!blog) {
    return (
      <main style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ fontSize: '2rem', color: 'var(--navy)', marginBottom: '1rem' }}>Post not found</h1>
        <p style={{ color: 'var(--steel-ink)', marginBottom: '1.5rem' }}>The article you requested does not exist or has moved.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/blogs" style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--amber)', textDecoration: 'none', borderRadius: '4px', color: '#fff', fontWeight: 'bold' }}>
            Back to Blogs
          </a>
          <a href="/" style={{ display: 'inline-block', padding: '0.5rem 1rem', border: '1px solid var(--amber-ink)', textDecoration: 'none', borderRadius: '4px', color: 'var(--amber-ink)', fontWeight: 'bold' }}>
            Go to Home
          </a>
        </div>
      </main>
    )
  }

  const ytID = youTubeId(blog.youtube_url)
  const related = relatedBlogs(db.blogs, blog)

  return (
    <main style={{ padding: '6rem 2rem 4rem', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
      <article>
      <a href="/blogs" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--amber-ink)', textDecoration: 'none', fontWeight: 600 }}>
        ← Back to all posts
      </a>

      <header style={{ marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--steel-ink)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
          {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
          {blogHeading(blog)}
        </h1>
      </header>

      {ytID && (
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <iframe 
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            src={`https://www.youtube.com/embed/${ytID}`} 
            title={blog.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen>
          </iframe>
        </div>
      )}

      {/* If no youtube video but there is an image */}
      {!ytID && blog.image_url && (
        <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <img src={blog.image_url} alt={blog.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
      )}

      {/* postHtml escapes all stored text, so this HTML holds only the tags it builds. */}
      <div className="post-content" dangerouslySetInnerHTML={{ __html: postHtml(blog.content, blog.title) }} />

      {related.length > 0 && (
        <nav className="related-posts" aria-label="Related services">
          <h2>Related waterproofing services</h2>
          <ul>
            {related.map(r => <li key={r.id}><a href={blogPath(r.slug)}>{blogHeading(r)}</a></li>)}
          </ul>
        </nav>
      )}
      </article>
    </main>
  )
}
