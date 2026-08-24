require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const run = async () => {
  try {
    await connectDB();

    const email = (process.env.ADMIN_EMAIL || "admin@campuspulse.local").toLowerCase();
    const password = process.env.ADMIN_PASSWORD || "admin123";
    const name = process.env.ADMIN_NAME || "CampusPulse Admin";

    let admin = await User.findOne({ email });
    if (!admin) {
      admin = await User.create({ name, email, password, role: "admin" });
      console.log(`Admin created: ${email}`);
    } else {
      admin.name = name;
      admin.role = "admin";
      admin.password = password;
      await admin.save();
      console.log(`Admin updated: ${email}`);
    }
  } catch (error) {
    console.error("Admin seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();
