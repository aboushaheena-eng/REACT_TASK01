export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white bg-zinc-950 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="text-2xl font-black tracking-tight text-white">
          Cine<span className="text-amber-400">List.</span>
        </a>

        <div className="flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="#home" className="transition hover:text-amber-400">
            Home
          </a>
          <a href="#movies" className="transition hover:text-amber-400">
            Movies
          </a>
          <a href="#top-rated" className="transition hover:text-amber-400">
            Top Rated
          </a>
        </div>
      </nav>
    </header>
  )
}