// import mongoose from "mongoose";

// const adminSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, minlength: 2, maxlength: 60 },
//     email: { type: String, required: true, unique: true, lowercase: true, index: true },
//     passwordHash: { type: String, required: true }
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Admin", adminSchema, "admins");


import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const Admins = mongoose.model("Admin", AdminSchema);

export default Admins;
