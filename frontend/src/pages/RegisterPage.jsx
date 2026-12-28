import { useState } from "react";
import { Link } from "react-router-dom";

function RegisterPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    function handleRegister(event) {

        event.preventDefault();

        setError("");
        setMessage("");

        if (password !== confirmPassword) {
            setError("הסיסמאות אינן תואמות");
            return;
        }

        setMessage("טופס ההרשמה מוכן. החיבור לשרת יתווסף בהמשך.");
    }

    return (
        <div dir="rtl" className="flex min-h-screen items-center justify-center bg-black/70 p-6 text-white">

            <section className="w-full max-w-md rounded-2xl bg-zinc-900 p-8">

                <h1 className="mb-2 text-center text-3xl font-bold">
                    Vero<span className="text-red-600">Cinema</span>
                </h1>

                <h2 className="mb-8 text-center text-2xl font-bold">
                    יצירת חשבון חדש
                </h2>

                <form onSubmit={handleRegister} className="space-y-5">

                    <div>
                        <label className="mb-2 block">
                            שם משתמש
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={event => setUsername(event.target.value)}
                            placeholder="בחר שם משתמש"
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
                            placeholder="בחר סיסמה"
                            required
                            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 outline-none focus:border-red-600"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block">
                            אימות סיסמה
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={event => setConfirmPassword(event.target.value)}
                            placeholder="הכנס שוב את הסיסמה"
                            required
                            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3 outline-none focus:border-red-600"
                        />
                    </div>

                    {error && (
                        <p className="text-center text-red-500">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="text-center text-zinc-400">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-red-600 p-3 font-bold hover:bg-red-700"
                    >
                        הרשמה
                    </button>

                </form>

                <p className="mt-6 text-center text-zinc-400">

                    כבר יש לך חשבון?{" "}

                    <Link
                        to="/login"
                        className="font-bold text-red-500 hover:text-red-400"
                    >
                        התחברות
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

export default RegisterPage;