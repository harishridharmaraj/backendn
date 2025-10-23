import mongoose, { Schema, model } from "mongoose";

const SchemeSchema = new Schema(
  {
    schemeName: { type: String, required: true },
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

const SchemeModel = model("schemes", SchemeSchema);

export default SchemeModel;
