import { useState } from 'react'
import Navigation from './components/Navigation'
import PostComposer from './components/PostComposer'
import Feed from './components/Feed'

export interface Post {
  id: string
  text: string
  image?: string
  timestamp: Date
}

export default function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      text: 'Welcome to Conomo! Start sharing your stories and moments here.',
      timestamp: new Date('2024-01-15T10:30:00'),
    },
  ])

  const handleNewPost = (text: string, image?: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      text,
      image,
      timestamp: new Date(),
    }
    setPosts([newPost, ...posts])
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 antialiased">
      <Navigation />
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <PostComposer onPost={handleNewPost} />
        <Feed posts={posts} />
      </main>
    </div>
  )
}
