import mongoose, { Schema, model } from "mongoose";

const AssetSchema = new Schema(
  {
    companyName: { type: String, required: true },
    address: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    added_by: { type: Schema.Types.ObjectId, ref: "users", required: true },
    status: { type: String, default: "active" },
    designs: [{ type: Schema.Types.ObjectId, ref: "designs" }],
  },
  { timestamps: true }
);

const AssetModel = model("assets", AssetSchema);

export default AssetModel;
