import { Post } from '../App'

interface FeedProps {
  posts: Post[]
}

export default function Feed({ posts }: FeedProps) {
  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    })
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <article
          key={post.id}
          className="overflow-hidden rounded-2xl border border-sky-200/50 bg-white shadow-lg shadow-sky-100/50 transition-all hover:shadow-xl hover:shadow-sky-200/50 hover:-translate-y-1"
        >
          {post.image && (
            <div className="aspect-square w-full overflow-hidden bg-slate-100">
              <img
                src={post.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          )}
          
          <div className="p-4">
            <p className="text-sm font-medium text-sky-600">
              {formatTimestamp(post.timestamp)}
            </p>
            {post.text && (
              <p className="mt-2 whitespace-pre-wrap text-base leading-relaxed text-slate-900">
                {post.text}
              </p>
            )}
          </div>

          <div className="border-t border-sky-100 px-4 py-3">
            <div className="flex items-center gap-6">
              <button className="group flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-rose-500">
                <svg className="h-5 w-5 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                Like
              </button>
              <button className="group flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-sky-600">
                <svg className="h-5 w-5 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                </svg>
                Comment
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
