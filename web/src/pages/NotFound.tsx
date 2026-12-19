import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | Sagar Hathi'
    return () => {
      document.title = 'Sagar Hathi | Software Test Engineer'
    }
  }, [])
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-mono text-primary">404</p>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">That page does not exist. It may have moved when the site was rebuilt.</p>
      <Button asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  )
}
