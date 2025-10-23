import express from "express";
import {
  addPayment,
  updateReceipt,
} from "../Controllers/paymentsController.js";

const PaymentRoute = express.Router();

PaymentRoute.post("/add/:id", addPayment);
PaymentRoute.put("/receipt/:id", updateReceipt);
// AreaRoute.delete("/delete/:id", delarea);

export default PaymentRoute;
