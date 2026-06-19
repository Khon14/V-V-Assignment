const mongoose = require("mongoose");
const User = require("./models/userModel");
require("dotenv").config();

async function createAdmin() {
  await mongoose.connect(process.env.MONGODB_URL);
  
  const admin = await User.create({
    firstname: "Admin",
    lastname: "User",
    email: "admin@admin.com",
    mobile: "0123456789",
    password: "admin123",
    role: "admin",
  });

  console.log("Admin created:", admin.email);
  mongoose.disconnect();
}

createAdmin();