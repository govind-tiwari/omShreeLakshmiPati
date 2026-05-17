import { useEffect } from 'react'

export default function BlogPost({ db, slug }) {
  const blog = (db.blogs || []).find(b => b.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (blog) {
      document.title = `${blog.meta_title || blog.title} - ${db.company?.name || 'OSL Waterproofing'}`
      let metaDesc = document.querySelector('meta[name="description"]')
      if (!metaDesc) {
        metaDesc = document.createElement('meta')
        metaDesc.name = "description"
        document.head.appendChild(metaDesc)
      }
      metaDesc.content = blog.meta_desc || ''
    }
  }, [blog, db.company])

  if (!blog) {
    return (
      <div style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
        <h2>Post not found</h2>
        <a href="/blogs" style={{ display: 'inline-block', marginTop: '1rem', padding: '0.5rem 1rem', background: 'var(--amber)', textDecoration: 'none', borderRadius: '4px', cursor: 'pointer', color: '#fff', fontWeight: 'bold' }}>
          Back to Blogs
        </a>
      </div>
    )
  }

  const ytID = getYouTubeID(blog.youtube_url)

  return (
    <article style={{ padding: '6rem 2rem 4rem', maxWidth: '800px', margin: '0 auto', minHeight: '80vh' }}>
      <a href="/blogs" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--amber)', textDecoration: 'none', fontWeight: 600 }}>
        ← Back to all posts
      </a>

      <header style={{ marginBottom: '3rem' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--steel)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
          {new Date(blog.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: 'var(--navy)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
          {blog.title}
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

      <div style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#333', whiteSpace: 'pre-wrap' }} dangerouslySetInnerHTML={{ __html: formatContent(blog.content) }} />
      
    </article>
  )
}

function getYouTubeID(url) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function formatContent(text) {
  if (!text) return '';
  // Convert newlines to <br> and wrap paragraphs
  const paragraphs = text.split('\n\n').filter(p => p.trim() !== '');
  return paragraphs.map(p => `<p style="margin-bottom: 1.5rem;">${p.replace(/\n/g, '<br/>')}</p>`).join('');
}
