import mongoose, { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["employee", "admin", "agent"],
      default: "agent",
      required: true,
    },
    areas: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "areas",
      },
    ],
    email: String,
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

const UserModel = model("users", UserSchema);

export default UserModel;
