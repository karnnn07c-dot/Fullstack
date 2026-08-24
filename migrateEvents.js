require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Registration = require("./models/Registration");

async function run() {
  await connectDB();
  const collection = mongoose.connection.collection("events");
  const docs = await collection.find({}).toArray();
  let updated = 0;
  let importedRegistrations = 0;

  for (const doc of docs) {
    const hasNewShape = doc.dateTime && doc.location && doc.capacity !== undefined;
    const oldRsvps = Array.isArray(doc.rsvps) ? doc.rsvps : [];

    if (!hasNewShape) {
      const set = {
        dateTime: doc.date || new Date(),
        location: doc.venue || "TBA",
        capacity: Number(doc.maxSeats || 1),
        imageUrl: doc.image || "",
      };
      await collection.updateOne(
        { _id: doc._id },
        {
          $set: set,
          $unset: { date: "", venue: "", maxSeats: "", seatsFilled: "", rsvps: "", image: "" },
        }
      );
      updated += 1;
    }

    for (const rsvp of oldRsvps) {
      if (!rsvp.studentEmail) continue;
      try {
        await Registration.updateOne(
          { event: doc._id, studentEmail: String(rsvp.studentEmail).toLowerCase() },
          {
            $setOnInsert: {
              event: doc._id,
              studentName: rsvp.studentName || "Unknown Student",
              studentEmail: String(rsvp.studentEmail).toLowerCase(),
              studentId: rsvp.studentId ? String(rsvp.studentId) : "",
              createdAt: rsvp.registeredAt || new Date(),
              updatedAt: rsvp.registeredAt || new Date(),
            },
          },
          { upsert: true }
        );
        importedRegistrations += 1;
      } catch (error) {
        if (error.code !== 11000) throw error;
      }
    }
  }

  console.log(`Migration complete. Event documents updated: ${updated}. RSVP records processed: ${importedRegistrations}.`);
  await mongoose.connection.close();
}

run().catch(async (error) => {
  console.error("Migration failed:", error.message);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
