import mongoose from 'mongoose';
import Booking from '../models/bookingModel.js';
import Car from '../models/carModel.js';

function tryParseJSON(value) {
  if (!value) return null;
  if (typeof value === 'object') return value;
  try { return JSON.parse(value); } catch { return value; }
}

function buildCarSummary(raw) {
  if (!raw) return {};
  return {
    id: raw._id || raw.id || null,
    make: raw.make || '',
    model: raw.model || '',
    year: raw.year || '',
    category: raw.category || '',
    dailyRate: raw.dailyRate || 0,
    image: raw.image || raw.carImage || '',
    transmission: raw.transmission || '',
    seats: raw.seats || '',
    fuelType: raw.fuelType || '',
    color: raw.color || '',
  };
}

const BLOCKING_STATUSES = ['pending', 'confirmed', 'ongoing'];

export const createBooking = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let { customer, email, phone, car, pickupDate, returnDate, amount, details, address, carImage } = req.body;

    if (!customer || !email || !car || !pickupDate || !returnDate) {
      await session.abortTransaction(); session.endSession();
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const pickup = new Date(pickupDate);
    const ret = new Date(returnDate);

    if (Number.isNaN(pickup.getTime()) || Number.isNaN(ret.getTime()) || pickup > ret) {
      await session.abortTransaction(); session.endSession();
      return res.status(400).json({ success: false, message: 'Invalid pickup and return date' });
    }

    let carSummary = null;

    if (typeof car === "string" && /^[0-9a-fA-F]{24}$/.test(car)) {
      const carDoc = await Car.findById(car).session(session).lean();
      if (!carDoc) { await session.abortTransaction(); session.endSession(); return res.status(404).json({ success: false, message: "Car not found" }); }
      carSummary = buildCarSummary(carDoc);
    } else {
      const parsed = tryParseJSON(car) || car;
      carSummary = buildCarSummary(parsed);
      if (!carSummary.id) { await session.abortTransaction(); session.endSession(); return res.status(400).json({ success: false, message: "Invalid car payload" }); }

      const carExists = await Car.exists({ _id: carSummary.id }).session(session);
      if (!carExists) { await session.abortTransaction(); session.endSession(); return res.status(404).json({ success: false, message: "Car not found" }); }
    }

    const carId = carSummary.id;

    const overlappingCount = await Booking.countDocuments({
      "car.id": carId,
      status: { $in: BLOCKING_STATUSES },
      pickupDate: { $lte: ret },
      returnDate: { $gte: pickup },
    }).session(session);

    if (overlappingCount > 0) {
      await session.abortTransaction(); session.endSession();
      return res.status(400).json({ success: false, message: "Car already booked for these dates" });
    }

    const bookingData = {
      userId: req?.user?._id || null,
      customer, email, phone,
      car: carSummary,
      carImage: carImage || carSummary.image || "",
      pickupDate: pickup,
      returnDate: ret,
      amount: Number(amount || 0),
      details: tryParseJSON(details),
      address: tryParseJSON(address),
      paymentStatus: "pending",
      status: "pending",
    };

    const createdArr = await Booking.create([bookingData], { session });
    const createdBooking = createdArr[0];

    await Car.findByIdAndUpdate(
      carId,
      { $push: { bookings: { bookingId: createdBooking._id, pickupDate: pickup, returnDate: ret, status: "pending" }}},
      { session }
    );

    await session.commitTransaction(); session.endSession();

    const saved = await Booking.findById(createdBooking._id).lean();
    return res.status(201).json({ success: true, booking: saved });

  } catch (error) {
    await session.abortTransaction().catch(() => {}); session.endSession();
    console.error('Create Booking Error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getBookings = async (req, res) => {
  try { 
    const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json(bookings);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    let updateData = {};
    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;

    const booking = await Booking.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    return res.status(200).json({ success: true, booking });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    return res.status(200).json({ success: true, booking });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    return res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
