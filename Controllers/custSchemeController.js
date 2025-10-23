import CustomerModel from "../Models/customers.js";
import CustSchemeModel from "../Models/customerSchemes.js";

export const addCustScheme = async (req, res) => {
  const { id } = req.params;
  const { schemeId, amount, joiningDate, added_by } = req.body;

  try {
    const newCustScheme = await CustSchemeModel.create({
      customerId: id,
      schemeId,
      amount,
      joiningDate,
      added_by,
    });

    const addSchemetoCust = await CustomerModel.findByIdAndUpdate(
      id,
      { $push: { scheme: newCustScheme._id } },
      { new: true }
    );

    res.status(200).json({ message: "Customer Scheme added successfully" });
  } catch (error) {
    console.error("Error adding Customer Scheme:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateScheme = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updateSchemeStatus = await CustSchemeModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updateSchemeStatus) {
      return res.status(404).json({ error: "Customer Scheme not found" });
    }
    res.status(200).json({ message: "Customer Scheme updated successfully" });
  } catch (error) {
    console.error("Error updating Customer Scheme:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
