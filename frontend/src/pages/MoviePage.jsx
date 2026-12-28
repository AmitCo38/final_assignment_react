import { useParams, Link } from "react-router-dom";
import { useState } from "react";

function MoviePage() {

    const { id } = useParams();

    const [name, setName] = useState("");
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    function addComment(event) {
        event.preventDefault();

        setComments([...comments, { name, comment }]);
        setName("");
        setComment("");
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
                        סרט {id}
                    </h1>

                    <p className="text-zinc-400 mb-6">
                        כאן יופיע תיאור הסרט
                    </p>

                    <p>קטגוריה: פלייסהולדר</p>
                    <p>אורך הסרט: 120 דקות</p>
                    <p>הגבלת גיל: 12+</p>
                    <p>שפה: אנגלית</p>
                    <p>כתוביות: עברית</p>
                </div>

            </div>

            <section className="mt-10 bg-zinc-900 p-6 rounded-xl">

                <h2 className="text-2xl font-bold mb-5">
                    בחירת הקרנה
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <input
                        type="date"
                        className="bg-zinc-800 p-3 rounded-lg"
                    />

                    <select className="bg-zinc-800 p-3 rounded-lg">
                        <option>12:00</option>
                        <option>16:00</option>
                        <option>19:00</option>
                        <option>22:00</option>
                    </select>

                    <select className="bg-zinc-800 p-3 rounded-lg">
                        <option>אולם רגיל - 50 ₪</option>
                        <option>אולם VIP - 70 ₪</option>
                    </select>

                </div>

                <Link
                    to={`/booking/${id}`}
                    className="mt-6 inline-block bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-bold"
                >
                    לבחירת מקומות
                </Link>

            </section>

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