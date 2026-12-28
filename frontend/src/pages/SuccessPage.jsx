import { useLocation, Link } from "react-router-dom";

function SuccessPage() {

    const location = useLocation();

    const order = location.state;

    if (!order) {
        return (
            <div dir="rtl" className="min-h-screen bg-black/70 p-8 text-center text-white">

                <h1 className="text-3xl font-bold">
                    לא נמצאה הזמנה
                </h1>

                <Link
                    to="/"
                    className="mt-6 inline-block rounded-lg bg-red-600 px-6 py-3"
                >
                    חזרה לדף הבית
                </Link>

            </div>
        );
    }

    return (
        <div dir="rtl" className="flex min-h-screen items-center justify-center bg-black/70 p-8 text-white">

            <section className="w-full max-w-lg rounded-2xl bg-zinc-900 p-10 text-center">

                <div className="mb-6 text-6xl text-green-500">
                    ✓
                </div>

                <h1 className="text-4xl font-bold text-red-600">
                    ההזמנה הושלמה בהצלחה!
                </h1>

                <p className="mt-4 text-zinc-400">
                    תודה שבחרתם ב-VeroCinema
                </p>

                <div className="mt-8 space-y-4 rounded-xl bg-zinc-800 p-6 text-right">

                    <h2 className="text-2xl font-bold">
                        פרטי ההזמנה
                    </h2>

                    <p>
                        מקומות: {order.selectedSeats.join(", ")}
                    </p>

                    <p>
                        כמות כרטיסים: {order.selectedSeats.length}
                    </p>

                    <p>
                        סוג כרטיס: {order.ticketType === "VIP" ? "VIP" : "רגיל"}
                    </p>

                    <hr className="border-zinc-600" />

                    <p className="text-2xl font-bold text-red-500">
                        סכום ההזמנה: {order.total} ₪
                    </p>

                </div>

                <p className="mt-6 text-xl font-bold">
                    צפייה מהנה!
                </p>

                <Link
                    to="/"
                    className="mt-6 block rounded-lg bg-red-600 p-4 font-bold hover:bg-red-700"
                >
                    חזרה לדף הבית
                </Link>

            </section>

        </div>
    );
}

export default SuccessPage;