import AssetModel from "../Models/asset.js";

export const addAsset = async (req, res) => {
  const { companyName,
    address,
    mobile,added_by,
    email } = req.body;

  try {
    const newAsset = await AssetModel.create({
      companyName,
      address,
      mobile,
      email,added_by
    });
    if (!newAsset) {
      return res.status(400).json({ error: "Asset already exists" });
    }

    res.status(200).json({ message: "Asset added successfully" });
  } catch (error) {
    console.error("Error adding Asset:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteAsset = async (req, res) => {
  const { id } = req.params;
  const role = req.header("role");

  try {
    // if (role === "admin") {
    // Delete Template
    const deleteAsset = await AssetModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteAsset) {
      return res.status(404).json({ error: "Asset not found" });
    }

    res.status(200).json({ message: "Asset deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting Asset", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const editAsset = async (req, res) => {
  const { id } = req.params;
  const { companyName, address, mobile, email } = req.body;
  try {
    const updatedAsset = await AssetModel.findByIdAndUpdate(
      id,
      { companyName, address, mobile, email },
      { new: true }
    );

    if (!updatedAsset) {
      return res.status(404).json({ error: "Asset not found" });
    }

    res.status(200).json({ message: "Asset updated successfully"   });
  } catch (error) {
    console.error("Error updating Asset:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const updateAsset = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updateAssetStatus = await AssetModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    console.log("test")
    if (!updateAssetStatus) {
      return res.status(404).json({ error: "Asset not found" });
    }
    res.status(200).json({ message: "Asset updated successfully" });
  } catch (error) {
    console.error("Error updating Asset:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
