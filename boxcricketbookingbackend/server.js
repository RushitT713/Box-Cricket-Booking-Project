// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");

// Replace with your email (and enable "less secure apps" if using Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Changed
    pass: process.env.EMAIL_PASS  // Changed
  }
});

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Connect to MongoDB (adjust the connection string as needed)
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Define Booking schema and model (using collection "booking_data")
const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  groundId: Number,          // Optional: if you need to store a ground id
  groundName: String,
  date: String,
  startTime: String,
  hours: Number,
  endTime: String,
  status: {
    type: String,
    default: "Pending"
  },
  amount: Number
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema, "booking_data");

// POST route: Add new booking
app.post("/api/bookings", async (req, res) => {
  try {
    const bookingData = req.body;
    const newBooking = new Booking(bookingData);
    await newBooking.save();
    // Email confirmation
    const mailOptions = {
      from: "rushit.trambadia131693@marwadiuniversity.ac.in",
      to: bookingData.email,
      subject: "Booking Confirmation - ISC Box Cricket",
      html: `
        <h3>Hi ${bookingData.name},</h3>
        <p>Your booking has been received with the following details:</p>
        <ul>
          <li><strong>Ground:</strong> ${bookingData.groundName}</li>
          <li><strong>Date:</strong> ${bookingData.date}</li>
          <li><strong>Time:</strong> ${bookingData.startTime} - ${bookingData.endTime}</li>
          <li><strong>Hours:</strong> ${bookingData.hours}</li>
          <li><strong>Amount:</strong> ₹${bookingData.amount}</li>
        </ul>
        <p>Status: <strong>${bookingData.status}</strong></p>
        <br>
        <p>Thank you for booking with us!</p>
        <p>– ISC Booking Team</p>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending email:", error);
      } else {
        console.log("Confirmation email sent:", info.response);
      }
    });

    res.status(201).json({ message: "Booking created successfully", booking: newBooking });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ message: "Error creating booking", error: err });
  }
});

// GET route: Fetch all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find({});
    res.status(200).json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ message: "Error fetching bookings", error: err });
  }
});

// PATCH route: update booking status by Mongo _id
// PATCH route: update booking status by Mongo _id + send email
app.patch("/api/bookings/:id", async (req, res) => {
  console.log("PATCH /api/bookings/:id called with", req.params.id, req.body.status);
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // ⬇️ Email template based on status
    let subject = "";
    let html = "";

    if (status === "Confirmed") {
      subject = "Your Booking is Confirmed ✅ - ISC Box Cricket";
      html = `
        <h3>Hi ${booking.name},</h3>
        <p>Your booking has been <strong>confirmed</strong>! Here are the details:</p>
        <ul>
          <li><strong>Ground:</strong> ${booking.groundName}</li>
          <li><strong>Date:</strong> ${booking.date}</li>
          <li><strong>Time:</strong> ${booking.startTime} - ${booking.endTime}</li>
          <li><strong>Duration:</strong> ${booking.hours} hours</li>
          <li><strong>Total Amount:</strong> ₹${booking.amount}</li>
        </ul>
        <p>See you on the ground!</p>
        <br>
        <p>– ISC Booking Team</p>
      `;
    } else if (status === "Canceled") {
      subject = "Your Booking has been Canceled ❌ - ISC Box Cricket";
      html = `
        <h3>Hi ${booking.name},</h3>
        <p>We regret to inform you that your booking has been <strong>canceled</strong>.</p>
        <ul>
          <li><strong>Ground:</strong> ${booking.groundName}</li>
          <li><strong>Date:</strong> ${booking.date}</li>
          <li><strong>Time:</strong> ${booking.startTime} - ${booking.endTime}</li>
        </ul>
        <p>If this was a mistake or you want to reschedule, please contact us.</p>
        <br>
        <p>– ISC Booking Team</p>
      `;
    }

    // ⬇️ Send email only if status changed to Confirmed or Canceled
    if (subject && html) {
      const mailOptions = {
        from: "rushit.trambadia131693@marwadiuniversity.ac.in",
        to: booking.email,
        subject,
        html
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error("Error sending status email:", error);
        } else {
          console.log("Status update email sent:", info.response);
        }
      });
    }

    res.status(200).json({ message: "Booking status updated", booking });
  } catch (err) {
    console.error("Error updating booking:", err);
    res.status(500).json({ message: "Error updating booking", error: err });
  }
});



// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
