const express = require("express");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const { protect, requireAdmin } = require("../middleware/auth");

const router = express.Router();

const withCounts = async (events) => {
  return Promise.all(
    events.map(async (event) => {
      const registered = await Registration.countDocuments({ event: event._id });
      const obj = event.toObject();
      return { ...obj, registered };
    })
  );
};

router.get("/", async (req, res) => {
  try {
    const events = await Event.find({ dateTime: { $gte: new Date() } }).sort({ dateTime: 1 });
    res.json(await withCounts(events));
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events", error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    const registered = await Registration.countDocuments({ event: event._id });
    res.json({ ...event.toObject(), registered });
  } catch (error) {
    res.status(400).json({ message: "Invalid event id" });
  }
});

router.post("/", protect, requireAdmin, async (req, res) => {
  try {
    const { title, category, dateTime, location, description, capacity, imageUrl } = req.body;
    if (!title || !category || !dateTime || !location || !description || !capacity) {
      return res.status(400).json({ message: "Please provide all required event fields" });
    }

    const event = await Event.create({
      title, category, dateTime, location, description,
      capacity: Number(capacity), imageUrl: imageUrl || "",
    });

    res.status(201).json({ ...event.toObject(), registered: 0 });
  } catch (error) {
    res.status(400).json({ message: "Failed to create event", error: error.message });
  }
});

router.put("/:id", protect, requireAdmin, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const registered = await Registration.countDocuments({ event: event._id });
    const newCapacity = Number(req.body.capacity);
    if (!Number.isInteger(newCapacity) || newCapacity < 1) {
      return res.status(400).json({ message: "Capacity must be a positive number" });
    }
    if (newCapacity < registered) {
      return res.status(400).json({ message: `Capacity cannot be below ${registered} existing registrations` });
    }

    const updated = await Event.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        category: req.body.category,
        dateTime: req.body.dateTime,
        location: req.body.location,
        description: req.body.description,
        capacity: newCapacity,
        imageUrl: req.body.imageUrl || "",
      },
      { new: true, runValidators: true }
    );

    res.json({ ...updated.toObject(), registered });
  } catch (error) {
    res.status(400).json({ message: "Failed to update event", error: error.message });
  }
});

router.delete("/:id", protect, requireAdmin, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    await Registration.deleteMany({ event: req.params.id });
    res.json({ message: "Event and registrations deleted" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete event" });
  }
});

module.exports = router;
