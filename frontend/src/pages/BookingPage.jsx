import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookingPage() {

    const { screeningId } = useParams();
    const navigate = useNavigate();

    const rows = ["A", "B", "C", "D", "E", "F"];
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

    const occupiedSeats = ["A3", "B4", "C5", "C6"];

    const [selectedSeats, setSelectedSeats] = useState([]);

    function selectSeat(seat) {

        if (selectedSeats.includes(seat)) {
            setSelectedSeats(
                selectedSeats.filter(item => item !== seat)
            );
        }
        else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    }

    return (
        <div dir="rtl" className="min-h-screen bg-zinc-950 text-white p-8">

            <h1 className="text-4xl font-bold text-center mb-3">
                בחירת מקומות
            </h1>

            <p className="text-zinc-400 text-center mb-10">
                הקרנה מספר {screeningId}
            </p>

            <div className="max-w-2xl mx-auto">

                <div className="bg-zinc-300 text-black text-center p-3 rounded-lg mb-12">
                    מסך הקולנוע
                </div>

                <div dir="ltr" className="overflow-x-auto">

                    {rows.map(row => (
                        <div
                            key={row}
                            className="flex justify-center gap-2 mb-3"
                        >

                            <span className="w-6 self-center">
                                {row}
                            </span>

                            {numbers.map(number => {

                                const seat = row + number;
                                const occupied = occupiedSeats.includes(seat);
                                const selected = selectedSeats.includes(seat);

                                return (
                                    <button
                                        key={seat}
                                        disabled={occupied}
                                        onClick={() => selectSeat(seat)}
                                        className={`w-12 h-12 rounded-lg font-bold
                                            ${occupied
                                                ? "bg-zinc-700 text-zinc-500 cursor-not-allowed"
                                                : selected
                                                    ? "bg-red-600"
                                                    : "bg-zinc-800 hover:bg-zinc-600"
                                            }`}
                                    >
                                        {number}
                                    </button>
                                );
                            })}

                        </div>
                    ))}

                </div>

                <div className="flex justify-center gap-6 mt-8">

                    <p>⬜ פנוי</p>
                    <p>🟥 נבחר</p>
                    <p>⬛ תפוס</p>

                </div>

                <div className="mt-10 bg-zinc-900 p-6 rounded-xl">

                    <h2 className="text-2xl font-bold mb-4">
                        סיכום בחירה
                    </h2>

                    <p>מספר מקומות: {selectedSeats.length}</p>

                    <p>
                        מקומות שנבחרו: {selectedSeats.join(", ")}
                    </p>

                    <button
                        disabled={selectedSeats.length === 0}
                        onClick={() => navigate("/checkout", {
                            state: { selectedSeats, screeningId }
                        })}
                        className="mt-6 w-full bg-red-600 hover:bg-red-700 disabled:opacity-40 p-3 rounded-lg font-bold"
                    >
                        המשך לתשלום
                    </button>

                </div>

            </div>

        </div>
    );
}

export default BookingPage;
