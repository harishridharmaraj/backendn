import PaymentModel from "../Models/payments.js";
import CustomerModel from "../Models/customers.js";
import CustSchemeModel from "../Models/customerSchemes.js";

export const addPayment = async (req, res) => {
  const {
    agentId,
    amountPaid,
    remarks,
    lat,
    long,
    collectionDate,
    customerId,
  } = req.body;
  const { id } = req.params;

  try {
    const newPayment = await PaymentModel.create({
      agentId,
      amountPaid,
      remarks,
      lat,
      long,
      collectionDate,
      schemeId: id,
      customerId,
    });

    // Update customer's specific scheme with new payment ID
    await CustSchemeModel.findByIdAndUpdate(
      { _id: id },
      {
        $push: { paymentsId: newPayment._id },
        $set: { paymentStatus: "paid" },
      },
      { new: true }
    );

    res.status(200).json({ message: "Payment added successfully" });
  } catch (error) {
    console.error("Error adding Payment:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateReceipt = async (req, res) => {
  const { receiptReference } = req.body;
  const { id } = req.params;

  try {
    const updatedPayment = await PaymentModel.findByIdAndUpdate(
      id,
      { receiptReference },
      { new: true }
    );

    if (!updatedPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.status(200).json({ message: "Receipt updated successfully" });
  } catch (error) {
    console.error("Error updating receipt:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
