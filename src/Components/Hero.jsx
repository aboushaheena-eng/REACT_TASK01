export default function Hero({ movieCount }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 py-24 md:py-36">
      <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <span className="mb-6 inline-block rounded-full border border-amber-400 bg-amber-900 px-4 py-2 text-sm text-amber-400">
          Your next favorite movie awaits
        </span>

        <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
          Discover your next
          <span className="text-amber-400"> favorite film.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
          Explore amazing movies, discover different genres, and find
          something worth watching tonight.
        </p>

        <p className="mt-4 text-sm text-zinc-500">
          Currently showcasing {movieCount} movies.
        </p>

        <a
          href="#movies"
          className="mt-8 inline-block rounded-xl bg-amber-400 px-8 py-4 font-bold text-zinc-950 transition hover:bg-amber-300 hover:scale-105"
        >
          Explore Movies →
        </a>
      </div>
    </section>
  )
}