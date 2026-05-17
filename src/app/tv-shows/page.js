const TvShows = () => {
    const shows = [
        {
            id: 1,
            title: "Neon City",
            seasons: "4 Seasons",
            genre: "Sci-Fi",
            image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
        },
        {
            id: 2,
            title: "Lost Empire",
            seasons: "3 Seasons",
            genre: "Fantasy",
            image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
        },
        {
            id: 3,
            title: "Crimson Files",
            seasons: "5 Seasons",
            genre: "Crime",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
        },
        {
            id: 4,
            title: "Parallel Minds",
            seasons: "2 Seasons",
            genre: "Thriller",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
        },
    ];

    return (
        <section className="bg-slate-900 py-20 px-8">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-white mb-3">
                    TV Shows
                </h2>

                <p className="text-slate-400 mb-12">
                    Binge-watch the most addictive series
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {shows.map((show) => (
                        <div
                            key={show.id}
                            className="group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500 transition-all duration-300"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={show.image}
                                    alt={show.title}
                                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                                />
                            </div>

                            <div className="p-5">
                                <h3 className="text-xl font-semibold text-white">
                                    {show.title}
                                </h3>

                                <p className="text-slate-400 text-sm mt-2">
                                    {show.seasons} • {show.genre}
                                </p>

                                <button className="mt-4 w-full bg-purple-500 text-white py-2 rounded-xl hover:bg-purple-600 transition">
                                    Watch Series
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TvShows;