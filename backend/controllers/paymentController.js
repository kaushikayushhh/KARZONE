import mongoose from "mongoose";
import Booking from "../models/bookingModel.js";
import Car from "../models/carModel.js";
import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config();

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const STRIPE_API_VERSION = "2022-11-15";

// Initialize Stripe
const getStripe = () => {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) throw new Error("Missing STRIPE_SECRET_KEY in .env");
  return new Stripe(key, { apiVersion: STRIPE_API_VERSION });
};

// Helper to normalize car structure
function buildCarSummary(car) {
  if (!car) return {};
  return {
    id: car._id || car.id || null,
    make: car.make || "",
    model: car.model || "",
    year: car.year || "",
    category: car.category || "",
    dailyRate: car.dailyRate || 0,
    image: car.image || car.carImage || "",
    transmission: car.transmission || "",
    seats: car.seats || "",
    fuelType: car.fuelType || "",
    color: car.color || "",
  };
}

// CREATE CHECKOUT SESSION
export const createCheckoutSession = async (req, res) => {
  try {
    const {
      userId,
      customer,
      email,
      phone,
      car,
      pickupDate,
      returnDate,
      amount,
      details,
      address,
      carImage,
    } = req.body;

    if (!email) return res.status(400).json({ success: false, message: "Email required" });
    if (!pickupDate || !returnDate) return res.status(400).json({ success: false, message: "Pickup & Return dates required" });

    const pd = new Date(pickupDate);
    const rd = new Date(returnDate);
    if (rd < pd) return res.status(400).json({ success: false, message: "Return date must be same or later than pickup date" });

    const total = Number(amount);
    if (!total || total <= 0) return res.status(400).json({ success: false, message: "Invalid amount" });

    // Ensure car data is full object
    let carData = typeof car === "string" ? JSON.parse(car) : car;
    const carId = carData.id || carData._id;
    const carDoc = await Car.findById(carId).lean();
    if (!carDoc) return res.status(404).json({ success: false, message: "Car not found" });

    const carSummary = buildCarSummary(carDoc);

    // Create pending booking
    const booking = await Booking.create({
      userId,
      customer,
      email,
      phone,
      car: carSummary,
      carImage: carImage || carSummary.image,
      pickupDate: pd,
      returnDate: rd,
      amount: total,
      paymentStatus: "pending",
      status: "pending",
      details: typeof details === "string" ? JSON.parse(details) : details || {},
      address: typeof address === "string" ? JSON.parse(address) : address || {},
      currency: "INR"
    });

    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: `${carSummary.make} ${carSummary.model}`,
              description: `Rental ${pd.toDateString()} → ${rd.toDateString()}`,
            },
            unit_amount: Math.round(total * 100),
          },
          quantity: 1,
        },
      ],
      success_url: `${CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/cancel`,
      metadata: {
        bookingId: booking._id.toString(),
        carId: carSummary.id,
      }
    });

    booking.sessionId = session.id;
    await booking.save();

    return res.json({ success: true, id: session.id, url: session.url, bookingId: booking._id });

  } catch (error) {
    console.error("CheckoutSession Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// SUCCESSFUL PAYMENT VERIFICATION
export const confirmPayment = async (req, res) => {
  try {
    const { session_id } = req.query;
    if (!session_id) return res.status(400).json({ success: false, message: "session_id required" });

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (!session || session.payment_status !== "paid")
      return res.status(400).json({ success: false, message: "Payment not completed", session });

    const bookingId = session.metadata?.bookingId;
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      {
        paymentStatus: "paid",
        status: "confirmed",
        paymentIntentId: session.payment_intent,
        paymentDetails: {
          amount_total: session.amount_total,
          currency: session.currency
        }
      },
      { new: true }
    );

    if (!booking)
      return res.status(404).json({ success: false, message: "Booking not found" });

    return res.json({ success: true, booking });

  } catch (error) {
    console.error("Confirm Payment Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
