import { useEffect } from 'react'

export default function BlogList({ db }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `Blog - ${db.company?.name || 'OSL Waterproofing'}`
  }, [db.company])

  const blogs = (db.blogs || []).filter(b => b.published)

  return (
    <div style={{ padding: '6rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '1rem', textAlign: 'center' }}>
        Waterproofing Tips & Updates
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--steel)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
        Read our latest articles, watch videos, and stay informed about the best waterproofing practices and solutions in Patna.
      </p>

      {blogs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: '#f8fafc', borderRadius: '12px' }}>
          <h3 style={{ color: 'var(--steel)' }}>More articles coming soon!</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {blogs.map(blog => (
            <a href={`/blog/${blog.slug}`} key={blog.id} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', transition: 'transform 0.2s', height: '100%', display: 'flex', flexDirection: 'column' }}
                   onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                
                {/* Thumbnail logic */}
                <div style={{ height: '200px', background: 'var(--navy-l)', position: 'relative' }}>
                  {blog.youtube_url ? (
                    <img 
                      src={`https://img.youtube.com/vi/${getYouTubeID(blog.youtube_url)}/maxresdefault.jpg`} 
                      alt={blog.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => e.target.src = `https://img.youtube.com/vi/${getYouTubeID(blog.youtube_url)}/hqdefault.jpg`}
                    />
                  ) : blog.image_url ? (
                    <img src={blog.image_url} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.2)', fontSize: '4rem' }}>📝</div>
                  )}
                  {blog.youtube_url && (
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255,0,0,0.8)', color: '#fff', width: '50px', height: '35px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      ▶
                    </div>
                  )}
                </div>

                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--amber)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                    {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '1rem', lineHeight: 1.4 }}>
                    {blog.title}
                  </h3>
                  <p style={{ color: 'var(--steel)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                    {blog.meta_desc || (blog.content ? blog.content.substring(0, 120) + '...' : '')}
                  </p>
                  <div style={{ marginTop: '1.5rem', color: 'var(--amber)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Read Article <span>→</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function getYouTubeID(url) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}
