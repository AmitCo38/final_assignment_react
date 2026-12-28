import { useState } from "react";
import { Link } from "react-router-dom";

function LoginPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleLogin(event) {
        event.preventDefault();

        setMessage("טופס ההתחברות מוכן. החיבור לשרת יתווסף בהמשך.");
    }

    return (
        <div dir="rtl" className="flex min-h-screen items-center justify-center bg-black/70 p-6 text-white">

            <section className="w-full max-w-md rounded-2xl bg-zinc-900 p-8">

                <h1 className="mb-2 text-center text-3xl font-bold">
                    Vero<span className="text-red-600">Cinema</span>
                </h1>

                <h2 className="mb-8 text-center text-2xl font-bold">
                    התחברות לחשבון
                </h2>

                <form onSubmit={handleLogin} className="space-y-5">

                    <div>
                        <label className="mb-2 block">
                            שם משתמש
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={event => setUsername(event.target.value)}
                            placeholder="הכנס שם משתמש"
                            required
                            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 outline-none focus:border-red-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block">
                            סיסמה
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={event => setPassword(event.target.value)}
                            placeholder="הכנס סיסמה"
                            required
                            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 outline-none focus:border-red-600"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-red-600 p-3 font-bold hover:bg-red-700"
                    >
                        התחברות
                    </button>

                </form>

                {message && (
                    <p className="mt-4 text-center text-zinc-400">
                        {message}
                    </p>
                )}

                <p className="mt-6 text-center text-zinc-400">

                    עדיין אין לך חשבון?{" "}

                    <Link
                        to="/register"
                        className="font-bold text-red-500 hover:text-red-400"
                    >
                        הרשמה
                    </Link>

                </p>

                <Link
                    to="/"
                    className="mt-6 block text-center text-zinc-400 hover:text-white"
                >
                    חזרה לדף הבית
                </Link>

            </section>

        </div>
    );
}

export default LoginPage;