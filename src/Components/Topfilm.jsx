import FilmCard from "./FilmCard";
export default function Topfilm({Films}){
    const topthree = Films.toSorted((a, b) => b.rating - a.rating)
    .slice(0, 3)
    return(
        <section id="top-rated">
            <div className="mb-7">
        <span className="text-sm font-semibold uppercase tracking-widest text-amber-400">
          Editor's selection
        </span>
        <h2 className="mt-2 text-3xl font-black text-blue md:text-4xl">
          Top 3 Movies
        </h2>

        <p className="mt-2 text-zinc-500">
          Our highest-rated movies, ranked by audience rating.
        </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {topthree.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
      </section> 
    )

}