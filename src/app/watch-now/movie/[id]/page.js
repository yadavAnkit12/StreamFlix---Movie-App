import { getMovieById } from "@/app/api-services/Api"

const MovieView = async ({ params }) => {
    const { id } = await params
    const movie = await getMovieById(id)

    return (
        <section className="min-h-screen bg-slate-950 text-white">

            {/* Hero Section */}
            <div
                className="relative h-[75vh] bg-cover bg-center"
                style={{ backgroundImage: `url(${movie.poster})` }}
            >
                <div className="absolute inset-0 bg-black/70"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-8 h-full flex items-end pb-20">
                    <div className="max-w-3xl">
                        <span className="bg-cyan-500 text-white px-4 py-1 rounded-full text-sm">
                            Featured Movie
                        </span>

                        <h1 className="text-6xl font-bold mt-4">
                            {movie.title}
                        </h1>

                        <div className="flex gap-4 mt-4 text-slate-300">
                            <span>{movie.year}</span>
                            <span>{movie.runtime}</span>
                            <span>{movie.genre}</span>
                            <span className="text-yellow-400">
                                ⭐ {movie.rated}
                            </span>
                        </div>

                        <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                            {movie.description}
                        </p>

                        <div className="mt-8 flex gap-4">
                            <button className="px-8 py-3 bg-cyan-500 rounded-xl hover:bg-cyan-600 transition cursor-pointer">
                                ▶ Watch Now
                            </button>

                            <button className="px-8 py-3 border border-slate-700 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                                + Watchlist
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Details Section */}
            <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-10">

                {/* Poster */}
                <div>
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="rounded-2xl shadow-2xl w-full"
                    />
                </div>

                {/* Info */}
                <div className="md:col-span-2 space-y-8">

                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-4">
                            Movie Details
                        </h2>

                        <div className="space-y-3 text-slate-300">
                            <p><span className="text-white font-semibold">Director:</span> {movie.director}</p>
                            <p><span className="text-white font-semibold">Genre:</span> {movie.genre}</p>
                            <p><span className="text-white font-semibold">Duration:</span> {movie.runtime}</p>
                            <p><span className="text-white font-semibold">Release Year:</span> {movie.year}</p>
                        </div>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-4">
                            Cast
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {movie.actors.split(', ').map((actor, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300"
                                >
                                    {actor}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-4">
                            Storyline
                        </h2>

                        <p className="text-slate-300 leading-relaxed">
                            {movie.plot}
                        </p>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default MovieView