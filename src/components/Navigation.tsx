export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-sky-200/50 bg-white/90 backdrop-blur-lg shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="images/uploaded-1773693158632-0.png" 
              alt="Conomo" 
              className="h-12 w-auto"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900">
              Profile
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
