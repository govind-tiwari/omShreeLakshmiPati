import { useEffect } from 'react'
import { BLOG_LIST_TITLE, blogDescription, blogHeading, blogPath, youTubeId as getYouTubeID } from '../utils/seo'

export default function BlogList({ db }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = BLOG_LIST_TITLE
  }, [])

  const blogs = (db.blogs || []).filter(b => b.published)

  return (
    <main style={{ padding: '6rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '1rem', textAlign: 'center' }}>
        Waterproofing Tips & Updates
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--steel-ink)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
        Read our latest articles, watch videos, and stay informed about the best waterproofing practices and solutions in Patna.
      </p>

      {blogs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: '#f8fafc', borderRadius: '12px' }}>
          <h3 style={{ color: 'var(--steel-ink)' }}>More articles coming soon!</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {blogs.map(blog => (
            <a href={blogPath(blog.slug)} key={blog.id} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', transition: 'transform 0.2s', height: '100%', display: 'flex', flexDirection: 'column' }}
                   onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                
                {/* Thumbnail logic */}
                <div style={{ height: '200px', background: 'var(--navy-l)', position: 'relative' }}>
                  {blog.youtube_url ? (
                    <img 
                      src={`https://img.youtube.com/vi/${getYouTubeID(blog.youtube_url)}/maxresdefault.jpg`} 
                      alt={blogHeading(blog)}
                      width="320"
                      height="180"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => e.target.src = `https://img.youtube.com/vi/${getYouTubeID(blog.youtube_url)}/hqdefault.jpg`}
                    />
                  ) : blog.image_url ? (
                    <img
                      src={blog.image_url}
                      alt={blogHeading(blog)}
                      width="320"
                      height="180"
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div aria-hidden="true" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', fontSize: '4rem' }}>📝</div>
                  )}
                  {blog.youtube_url && (
                    <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255,0,0,0.8)', color: '#fff', width: '50px', height: '35px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      ▶
                    </div>
                  )}
                </div>

                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--amber-ink)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                    {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem', lineHeight: 1.4 }}>
                    {blogHeading(blog)}
                  </h2>
                  <p style={{ color: 'var(--steel-ink)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                    {blogDescription(blog)}
                  </p>
                  <div style={{ marginTop: '1.5rem', color: 'var(--amber-ink)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Read Article <span>→</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </main>
  )
}
