const express = require("express");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const { protect, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const eventId = req.body.eventId;
    const studentName = String(req.body.studentName || "").trim();
    const studentEmail = String(req.body.studentEmail || "").trim().toLowerCase();
    const studentId = String(req.body.studentId || "").trim();

    if (!eventId || !studentName || !studentEmail) {
      return res.status(400).json({ message: "Event, student name and email are required" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const duplicate = await Registration.findOne({ event: eventId, studentEmail });
    if (duplicate) {
      return res.status(409).json({ message: "This email is already registered for this event" });
    }

    const registered = await Registration.countDocuments({ event: eventId });
    if (registered >= event.capacity) {
      return res.status(409).json({ message: "Event is sold out" });
    }

    const registration = await Registration.create({
      event: eventId, studentName, studentEmail, studentId,
    });

    res.status(201).json({ message: "Registration successful", registration });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "This email is already registered for this event" });
    }
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

router.get("/event/:eventId", protect, requireAdmin, async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(400).json({ message: "Failed to load registrations" });
  }
});

module.exports = router;
