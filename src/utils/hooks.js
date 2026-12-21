import { useState, useEffect } from 'react'

export function useIsMobile() {
  // Start false on the server and client, then measure after mount so mobile hydration matches SSR.
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return isMobile
}
