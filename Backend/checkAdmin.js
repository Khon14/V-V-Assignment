const mongoose = require("mongoose");
const User = require("./models/userModel");
require("dotenv").config();

async function check() {
  await mongoose.connect(process.env.MONGODB_URL);
  const user = await User.findOne({ role: "admin" });
  console.log(user);
  mongoose.disconnect();
}

check();