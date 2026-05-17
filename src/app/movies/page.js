import { getAllMovies } from "../api-services/Api";
import MovieList from "./MovieList";

const Movies = async () => {
    const data = await getAllMovies()

    return (
        <section className="bg-slate-950 py-20 px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-white mb-3">
                    Popular Movies
                </h2>
                <p className="text-slate-400 mb-12">
                    Stream the most watched titles right now
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <MovieList data={data.data} />
                </div>
            </div>
        </section>
    );
};

export default Movies;