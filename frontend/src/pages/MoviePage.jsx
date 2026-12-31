
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getMovieById, addMovieComment } from "../services/movieService";

function MoviePage() {

    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    const [commentError, setCommentError] = useState("");

    useEffect(() => {

        setMovie(null);
        setError("");
        setCommentError("");

        getMovieById(id)
            .then(data => {
                setMovie(data);
                setComments(data.comments);
            })
            .catch(() => {
                setError("טעינת הסרט נכשלה");
            });

    }, [id]);

    async function addComment(event) {

        event.preventDefault();

        setCommentError("");

        try {
            const updatedMovie = await addMovieComment(id, {
                name,
                comment
            });

            setComments(updatedMovie.comments);

            setName("");
            setComment("");
        }

        catch(error) {
            setCommentError("פרסום התגובה נכשל");
        }
    }

    if (error) {
        return <p className="text-red-500">{error}</p>;
    }

    if (!movie) {
        return <p className="text-white">טוען סרט...</p>;
    }

    return (
        <div dir="rtl" className="min-h-screen bg-zinc-950 text-white p-10">

            <Link to="/" className="text-red-500">
                חזרה לדף הבית
            </Link>

            <div className="mt-8 flex flex-col md:flex-row gap-10">

                <div className="w-full md:w-72 h-96 bg-zinc-800 rounded-xl flex items-center justify-center">
                    תמונת הסרט
                </div>

                <div>
                    <h1 className="text-5xl font-bold mb-6">
                        {movie.name}
                    </h1>

                    <p>קטגוריה: {movie.category}</p>
                    <p>שנת יציאה: {movie.year}</p>
                    <p>דירוג: {"⭐".repeat(movie.stars)}</p>
                </div>

            </div>

            <section className="mt-10 bg-zinc-900 p-6 rounded-xl">

                <h2 className="text-2xl font-bold mb-5">
                    תגובות
                </h2>

                <form onSubmit={addComment}>

                    <input
                        className="w-full bg-zinc-800 p-3 rounded-lg mb-4"
                        placeholder="שם משתמש"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />

                    <textarea
                        className="w-full bg-zinc-800 p-3 rounded-lg mb-4"
                        placeholder="כתבו תגובה על הסרט"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
                    >
                        פרסום תגובה
                    </button>

                </form>

                {commentError && (
                    <p className="text-red-500 mt-4">
                        {commentError}
                    </p>
                )}

                {comments.map((item, index) => (
                    <div key={index} className="mt-4 bg-zinc-800 p-4 rounded-lg">
                        <h3 className="font-bold">{item.name}</h3>
                        <p>{item.comment}</p>
                    </div>
                ))}

            </section>

        </div>
    );
}

export default MoviePage;
