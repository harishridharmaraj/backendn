import SchemeModel from "../Models/schemes.js";

export const addSchemes = async (req, res) => {
  const { schemeName, area } = req.body;

  try {
    const newScheme = await SchemeModel.create({
      schemeName,
      area,
    });
    if (!newScheme) {
      return res.status(400).json({ error: "Scheme already exists" });
    }

    res.status(200).json({ message: "Scheme added successfully" });
  } catch (error) {
    console.error("Error adding Scheme:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteSchemes = async (req, res) => {
  const { id } = req.params;
  const role = req.header("role");

  try {
    // if (role === "admin") {
    // Delete Template
    const deleteScheme = await SchemeModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteScheme) {
      return res.status(404).json({ error: "Scheme not found" });
    }

    res.status(200).json({ message: "Scheme deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting Scheme", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
