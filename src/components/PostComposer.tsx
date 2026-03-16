import { useState, useRef } from 'react'

interface PostComposerProps {
  onPost: (text: string, image?: string) => void
}

export default function PostComposer({ onPost }: PostComposerProps) {
  const [text, setText] = useState('')
  const [previewImage, setPreviewImage] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setPreviewImage('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = () => {
    if (text.trim() || previewImage) {
      onPost(text, previewImage)
      setText('')
      setPreviewImage('')
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-sky-200/50 bg-white shadow-lg shadow-sky-100/50">
      <div className="p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your story..."
          className="w-full resize-none border-0 bg-transparent text-base text-slate-900 placeholder-sky-400 focus:outline-none focus:ring-0"
          rows={3}
        />

        {previewImage && (
          <div className="relative mt-3 overflow-hidden rounded-xl">
            <img
              src={previewImage}
              alt="Preview"
              className="h-full w-full object-cover"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute right-2 top-2 rounded-full bg-slate-900/80 p-2 text-white transition-colors hover:bg-slate-900"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-sky-100 px-4 py-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
          id="image-upload"
        />
        <label
          htmlFor="image-upload"
          className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          Photo
        </label>

        <button
          onClick={handleSubmit}
          disabled={!text.trim() && !previewImage}
          className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition-all hover:shadow-xl hover:shadow-sky-500/40 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-lg"
        >
          Post
        </button>
      </div>
    </div>
  )
}
