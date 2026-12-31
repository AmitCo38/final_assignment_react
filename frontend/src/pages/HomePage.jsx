import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMovies } from "../services/movieService";


function HomePage() {

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {

        getMovies()
            .then(data => setMovies(data))
            .catch(() => {
                setError("טעינת הסרטים נכשלה");
            });

    }, []);

    return (
        <div dir="rtl" className="min-h-screen bg-black/70 text-white">

            <header className="flex flex-wrap items-center justify-between gap-4 bg-black/80 px-8 py-4">

                <Link to="/" className="text-3xl font-bold">
                    Vero<span className="text-red-600">Cinema</span>
                </Link>

                <div className="flex gap-3">

                    <Link
                        to="/login"
                        className="rounded-lg bg-red-600 px-6 py-3 font-bold hover:bg-red-700"
                    >
                        התחברות
                    </Link>

                    <Link
                        to="/register"
                        className="rounded-lg border border-red-600 px-6 py-3 font-bold hover:bg-red-600"
                    >
                        הרשמה
                    </Link>

                </div>

            </header>

            <section className="px-8 py-20 text-center">

                <h1 className="text-5xl font-bold">
                    ברוכים הבאים ל-
                    Vero<span className="text-red-600">Cinema</span>
                </h1>

                <p className="mt-4 text-xl text-zinc-300">
                    חוויית הקולנוע הבאה שלכם מתחילה כאן
                </p>

            </section>

            <section className="p-8">

                <h2 className="mb-8 text-3xl font-bold text-red-600">
                    עכשיו בקולנוע
                </h2>

                {error && (
                    <p className="mb-4 text-red-500">
                        {error}
                    </p>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {movies.map(movie => (
                        <div
                            key={movie.id}
                            className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
                        >

                            <div className="flex h-72 items-center justify-center rounded-lg bg-zinc-800 text-zinc-400">
                                תמונת הסרט
                            </div>

                            <h3 className="mt-4 text-2xl font-bold">
                                {movie.name}
                            </h3>

                            <p className="mt-2 text-zinc-400">
                                {movie.description || "תיאור הסרט"}
                            </p>

                            <Link
                                to={`/movies/${movie.id}`}
                                className="mt-4 block rounded-lg bg-red-600 p-3 text-center font-bold hover:bg-red-700"
                            >
                               פרטי הסרט    
                            </Link>

                        </div>
                    ))}

                </div>

            </section>

            <footer className="mt-10 border-t border-zinc-800 bg-black/80 p-6 text-center text-zinc-400">
                VeroCinema ©
            </footer>

        </div>
    );
}

export default HomePage;