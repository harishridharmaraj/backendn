import mongoose, { Schema, model } from "mongoose";

const AreaSchema = new Schema(
  {
    areaName: { type: String, required: true },
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

const AreaModel = model("areas", AreaSchema);

export default AreaModel;
