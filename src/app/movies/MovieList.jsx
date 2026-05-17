import Link from "next/link";

const MovieList = ({ data }) => {

    if (!data || data.length === 0) {
        return <p className="text-slate-400 text-center col-span-full">No movies available at the moment.</p>;
    }

    return <>
        {data.map((movie) => (
            <div
                key={movie.id}
                className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500 transition-all duration-300"
            >
                <div className="overflow-hidden">
                    <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                    />
                </div>

                <div className="p-5">
                    <h3 className="text-xl font-semibold text-white">
                        {movie.title}
                    </h3>

                    <p className="text-slate-400 text-sm mt-2">
                        {movie.year} • {movie.genre}
                    </p>

                    <button className="mt-4 w-full bg-cyan-500 text-white py-2 rounded-xl hover:bg-cyan-600 transition cursor-pointer">
                        <Link  href={`/watch-now/movie/${movie.id}`} className="block text-center">
                            Watch now
                        </Link>
                    </button>
                </div>
            </div>
        ))}
    </>
}
export default MovieList;