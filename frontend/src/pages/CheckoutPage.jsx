import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function CheckoutPage() {

    const location = useLocation();
    const navigate = useNavigate();

    let selectedSeats = [];

    if (location.state && location.state.selectedSeats) {
        selectedSeats = location.state.selectedSeats;
    }

    const [ticketType, setTicketType] = useState("regular");
    const [quantities, setQuantities] = useState({});

    const regularPrice = 50;
    const vipPrice = 70;

    const products = [
        { id: 1, name: "פופקורן קטן", price: 38 },
        { id: 2, name: "פופקורן בינוני", price: 50 },
        { id: 3, name: "פופקורן גדול", price: 58 },

        { id: 4, name: "נאצ'וס קטן", price: 24 },
        { id: 5, name: "נאצ'וס בינוני", price: 32 },
        { id: 6, name: "נאצ'וס גדול", price: 40 },

        { id: 7, name: "שתייה קטנה", price: 10 },
        { id: 8, name: "שתייה בינונית", price: 15 },
        { id: 9, name: "שתייה גדולה", price: 18 }
    ];

    function getQuantity(id) {
        return quantities[id] || 0;
    }

    function changeQuantity(id, amount) {

        let newQuantity = getQuantity(id) + amount;

        if (newQuantity < 0) {
            return;
        }

        const updatedQuantities = { ...quantities };

        updatedQuantities[id] = newQuantity;

        setQuantities(updatedQuantities);
    }

    let ticketPrice = regularPrice;

    if (ticketType === "VIP") {
        ticketPrice = vipPrice;
    }

    const ticketsTotal = selectedSeats.length * ticketPrice;

    let snacksTotal = 0;

    for (let i = 0; i < products.length; i++) {

        const product = products[i];
        const quantity = getQuantity(product.id);

        snacksTotal += product.price * quantity;
    }

    const combos = Math.min(
        getQuantity(3),
        getQuantity(6),
        getQuantity(9)
    );

    const discount = combos * 16;

    const total = ticketsTotal + snacksTotal - discount;

    function finishOrder() {
        navigate("/success", {
            state: {
                selectedSeats,
                ticketType,
                total
            }
        });
    }

    return (
        <div dir="rtl" className="min-h-screen bg-black/70 p-8 text-white">

            <h1 className="mb-8 text-4xl font-bold text-red-600">
                סיכום הזמנה ותשלום
            </h1>

            <section className="mb-8 rounded-xl bg-zinc-900 p-6">

                <h2 className="mb-4 text-2xl font-bold">
                    הכרטיסים שלכם
                </h2>

                <p>
                    מקומות: {selectedSeats.join(", ") || "לא נבחרו מקומות"}
                </p>

                <p>
                    כמות כרטיסים: {selectedSeats.length}
                </p>

                <select
                    value={ticketType}
                    onChange={event => setTicketType(event.target.value)}
                    className="mt-4 rounded-lg bg-zinc-800 p-3"
                >
                    <option value="regular">
                        כרטיס רגיל - {regularPrice} ₪
                    </option>

                    <option value="VIP">
                        כרטיס VIP - {vipPrice} ₪
                    </option>
                </select>

                <p className="mt-4">
                    מחיר הכרטיסים: {ticketsTotal} ₪
                </p>

            </section>

            <h2 className="mb-6 text-2xl font-bold">
                חטיפים ושתייה
            </h2>

            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">

                {products.map(product => (
                    <div
                        key={product.id}
                        className="rounded-xl bg-zinc-900 p-5"
                    >

                        <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-zinc-800 text-zinc-500">
                            תמונת מוצר
                        </div>

                        <h3 className="text-xl font-bold">
                            {product.name}
                        </h3>

                        <p className="mt-2 text-zinc-400">
                            {product.price} ₪
                        </p>

                        <div className="mt-4 flex items-center gap-4">

                            <button
                                onClick={() => changeQuantity(product.id, 1)}
                                className="rounded bg-red-600 px-4 py-2 hover:bg-red-700"
                            >
                                +
                            </button>

                            <span>
                                {getQuantity(product.id)}
                            </span>

                            <button
                                onClick={() => changeQuantity(product.id, -1)}
                                className="rounded bg-zinc-700 px-4 py-2"
                            >
                                -
                            </button>

                        </div>

                    </div>
                ))}

            </section>

            <section className="mt-8 rounded-xl bg-zinc-900 p-6">

                <h2 className="mb-4 text-2xl font-bold">
                    סיכום לתשלום
                </h2>

                <p>כרטיסים: {ticketsTotal} ₪</p>

                <p>חטיפים ושתייה: {snacksTotal} ₪</p>

                <p className="text-green-500">
                    הנחת קומבו: {discount} ₪
                </p>

                <hr className="my-4 border-zinc-700" />

                <p className="text-3xl font-bold text-red-500">
                    סך הכל: {total} ₪
                </p>

                <button
                    disabled={selectedSeats.length === 0}
                    onClick={finishOrder}
                    className="mt-6 w-full rounded-lg bg-red-600 p-4 font-bold hover:bg-red-700 disabled:opacity-50"
                >
                    סיום הזמנה
                </button>

            </section>

        </div>
    );
}

export default CheckoutPage;