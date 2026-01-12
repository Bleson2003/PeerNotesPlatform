const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ username: "admin" });
    if (existingAdmin) {
      console.log("⚠️  Admin account already exists!");
      console.log("Username: admin");
      console.log("Password: admin@123");
      process.exit(0);
    }

    // Create admin account
    const admin = new User({
      username: "admin",
      password: "admin@123",
      role: "admin"
    });

    await admin.save();
    console.log("✅ Admin account created successfully!");
    console.log("Username: admin");
    console.log("Password: admin@123");
    console.log("\n⚠️  IMPORTANT: Change this password after your first login!");

    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
}

createAdmin();
