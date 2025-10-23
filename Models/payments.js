import mongoose, { Schema, model } from "mongoose";

const PaymentSchema = new Schema(
  {
    customerId: { type: Schema.Types.ObjectId, ref: "customers" },
    schemeId: { type: Schema.Types.ObjectId, ref: "customerSchemes" },
    agentId: { type: Schema.Types.ObjectId, ref: "users" },
    amountPaid: Number,
    remarks: String,
    lat: { type: String, required: true },
    long: { type: String, required: true },
    collectionDate: String,
    receiptReference: String, // manually generated receipt ID
  },
  { timestamps: true }
);

const PaymentModel = model("payments", PaymentSchema);

export default PaymentModel;
