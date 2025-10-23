import mongoose, { Schema, model } from "mongoose";

const CustomerSchema = new Schema(
  {
    name: { type: String, required: true },
    mobile: { type: Number, required: true },
    address: String,
    email: String,
    idproofType: { type: String, required: true }, // 'aadhar' | 'pan' | 'voterid' | 'passport'
    idproofNumber: { type: String, required: true },
    area: { type: Schema.Types.ObjectId, ref: "areas" },
    lat: { type: String },
    long: { type: String },
    joinedDate: String,
    scheme: [{ type: Schema.Types.ObjectId, ref: "customerSchemes" }],
    agent: { type: Schema.Types.ObjectId, ref: "users" }, // Agent ID who added the customer
    status: { type: String, default: "active" },
    LocationImg: String, // URL or path to the customer's image
  },
  { timestamps: true }
);

const CustomerModel = model("customers", CustomerSchema);

export default CustomerModel;
