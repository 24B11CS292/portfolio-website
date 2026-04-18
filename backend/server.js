const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:3000", // change after deploy
}));
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ✅ Schema & Model
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const Message = mongoose.model("Message", messageSchema);

// ✅ Email Transporter (FIXED)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // ✅ Fix for SSL error
  },
});

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("🚀 Backend is running...");
});

// ✅ Contact Route
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 🔍 Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Save to MongoDB
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    // ✅ Send Email (optional - won't break app)
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "📩 New Portfolio Contact Message",
        text: `
Name: ${name}
Email: ${email}
Message: ${message}
        `,
      });
      console.log("📧 Email sent successfully");
    } catch (emailError) {
      console.error("❌ Email failed:", emailError.message);
    }

    // ✅ Final Response
    res.status(200).json({
      success: true,
      message: "✅ Message saved successfully!",
    });

  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({
      success: false,
      message: "❌ Server error",
    });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});