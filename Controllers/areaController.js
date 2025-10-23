import AreaModel from "../Models/area.js";

export const addArea = async (req, res) => {
  const { areaName } = req.body;

  try {
    const newArea = await AreaModel.create({
      areaName,
    });
    if (!newArea) {
      return res.status(400).json({ error: "Area already exists" });
    }

    res.status(200).json({ message: "Area added successfully" });
  } catch (error) {
    console.error("Error adding Area:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteArea = async (req, res) => {
  const { id } = req.params;
  const role = req.header("role");

  try {
    // if (role === "admin") {
    // Delete Template
    const deleteArea = await AreaModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteArea) {
      return res.status(404).json({ error: "Area not found" });
    }

    res.status(200).json({ message: "Area deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting Area", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
