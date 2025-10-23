import mongoose, { Schema, model } from "mongoose";

const CustSchemeSchema = new Schema(
  {
    customerId: { type: Schema.Types.ObjectId, ref: "customers" },
    schemeId: { type: Schema.Types.ObjectId, ref: "schemes" },
    paymentsId: [{ type: Schema.Types.ObjectId, ref: "payments" }],
    amount: Number,
    joiningDate: String,
    receiptReference: String, // manually generated receipt ID
    paymentStatus: { type: String, default: "unpaid" },
    status: { type: String, default: "active" },
    added_by: { type: Schema.Types.ObjectId, ref: "users" },
  },
  { timestamps: true }
);

const CustSchemeModel = model("customerSchemes", CustSchemeSchema);

export default CustSchemeModel;
