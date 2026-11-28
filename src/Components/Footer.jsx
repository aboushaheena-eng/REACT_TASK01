export default function Footer() {
  return (
    <footer className="border-t border-white/10  bg-zinc-950 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xl font-black text-white">
          Cine<span className="text-amber-400">List.</span>
        </p>

        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} CineList. All rights reserved.
        </p>
      </div>
    </footer>
  )
}