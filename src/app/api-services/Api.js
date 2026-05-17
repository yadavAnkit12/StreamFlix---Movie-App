
const getAllMovies = async () => {
    try {
        const response = await fetch('https://fooapi.com/api/movies');
        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching movies:', error);
        return [];
    }
};

const getMovieById = async (id) => {
    try {
        const response = await fetch(`https://fooapi.com/api/movies/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch movie details');
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error(`Error fetching movie with ID ${id}:`, error);
        return null;
    }
};

export { getAllMovies, getMovieById };