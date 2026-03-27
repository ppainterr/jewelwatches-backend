

console.log("🔥 NIEUWE SERVER ACTIEF 🔥");

const express = require("express");
const Stripe = require("stripe");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 👉 JOUW ECHTE KEY
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// TEST
app.get("/", (req, res) => {
    res.send("Server werkt 🔥");
});

// ✅ ENIGE checkout route
 // TEST
app.get("/", (req, res) => {
    res.send("Server werkt 🔥");
});

// ✅ checkout route
app.post("/create-checkout-session", async (req, res) => {
    try {
        console.log("🔥 REQUEST BINNEN", req.body);

        const items = req.body.items;

        console.log("ITEMS BACKEND:", JSON.stringify(items, null, 2));

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card", "ideal"],

            line_items: items.map(item => ({
                price_data: {
                    currency: "eur",
                    product_data: {
                        name: item.name,
                    },
                    unit_amount: item.price * 100,
                },
                quantity: item.quantity || 1,
            })),

            mode: "payment",
            success_url: "https://jewelwatches.nl/success.html",
            cancel_url: "https://jewelwatches.nl/cart.html",
        });

        res.json({ url: session.url });

    } catch (err) {
        console.error("❌ STRIPE ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// 🔥 DIT MOET HIER STAAN (BUITEN DE ROUTE)
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log("Server draait 🚀 op poort " + PORT);
});