import DesignsModel from "../Models/designs.js";
import AssetModel from "../Models/asset.js";
export const addDesigns = async (req, res) => {
  const { designName,
    assetType,
    location,
    amount,
    agent,
    startDate,
    endDate,
    nextReminderDate,
    assetref } = req.body;
   

  try {
    const newDesigns = await DesignsModel.create({
      designName,
      assetType,
      location,
      amount,
      agent,
      startDate,
      endDate,
      nextReminderDate,
      assetref
    });
    if (!newDesigns) {
      return res.status(400).json({ error: "Designs already exists" });
    }
    const asset = await AssetModel.findById(assetref);
    if (!asset) {
      return res.status(404).json({ error: "Asset not found" });
    }
    asset.designs.push(newDesigns._id);
    await asset.save();
    

    res.status(200).json({ message: "Designs added successfully" });
  } catch (error) {
    console.error("Error adding Designs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteDesigns = async (req, res) => {
  const { id } = req.params;
  const role = req.header("role");

  try {
    // if (role === "admin") {
    // Delete Template
    const deleteDesigns = await DesignsModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteDesigns) {
      return res.status(404).json({ error: "Designs not found" });
    }

    res.status(200).json({ message: "Designs deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting Designs", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const editDesigns = async (req, res) => {
  const { id } = req.params;
  const { designName, assetType, location, amount, agent, startDate, endDate, nextReminderDate } = req.body;

  try {
    const updatedDesigns = await DesignsModel.findByIdAndUpdate(
      id,
      { designName, assetType, location, amount, agent, startDate, endDate, nextReminderDate },
      { new: true }
    );

    if (!updatedDesigns) {
      return res.status(404).json({ error: "Designs not found" });
    }

    res.status(200).json({ message: "Designs updated successfully", updatedDesigns });
  } catch (error) {
    console.error("Error updating Designs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}



export const updateDesignPhoto = async (req, res) => {
  const { id } = req.params;

  if (!req.file) {
    return res.status(400).json({ error: "Image file is required" });
  }

  try {
    const design = await DesignsModel.findById(id);
    if (!design) return res.status(404).json({ error: "Design not found" });

    design.images.push({
      image: req.file.filename, // or use full path `uploads/${req.file.filename}`
      update: "Photo updated from camera",
      createdAt: new Date(),
    });

    await design.save();

    res.status(200).json({ message: "Photo uploaded successfully" });
  } catch (error) {
    console.error("Error uploading image:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const updateLocation = async (req, res) => {
  const { id } = req.params;
  const { lat, long } = req.body;
  try {
    const updateLocation = await DesignsModel.findByIdAndUpdate(
      id,
      { lat, long },
      { new: true }
    );
    if (!updateLocation) {
      return res.status(404).json({ error: "Design not found" });
    }
    res.status(200).json({ message: "Design location updated successfully" });
  } catch (error) {
    console.error("Error updating Design location:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateDesign = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updateDesignStatus = await DesignsModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updateDesignStatus) {
      return res.status(404).json({ error: "Design not found" });
    }
    res.status(200).json({ message: "Design updated successfully" });
  } catch (error) {
    console.error("Error updating Design:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
