import { useEffect, useState } from 'react'

/** Routage minimal par hash (#/sante/praticiens), compatible avec tout hébergement statique. */
function current(): string[] {
  return window.location.hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean)
}

/** Paramètres après le « ? » du hash. */
export function hashQuery(): URLSearchParams {
  return new URLSearchParams(window.location.hash.split('?')[1] ?? '')
}

export function useRoute(): string[] {
  const [path, setPath] = useState(current)
  useEffect(() => {
    const onChange = () => {
      setPath(current())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

export function navigate(to: string) {
  window.location.hash = to.startsWith('/') ? to : `/${to}`
}

export function back(fallback: string) {
  if (window.history.length > 1) window.history.back()
  else navigate(fallback)
}
