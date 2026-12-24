import { useState, useEffect } from "react";
import { getMovies } from "../services/movieService";

function HomePage() {

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        getMovies(controller.signal)
            .then(data => setMovies(data))
            .catch(() => {
                if (!controller.signal.aborted)
                    setError("Failed to load movies");
            });

        return () => controller.abort();

    }, []);

    return (
        <div>
            <h1>Home Page</h1>

            {error && <p>{error}</p>}

            {movies.map(movie => (
                <p key={movie.id}>{movie.name}</p>
            ))}
        </div>
    );
}

export default HomePage;