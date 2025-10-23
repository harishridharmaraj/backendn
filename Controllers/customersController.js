import CustomerModel from "../Models/customers.js";

export const addCustomer = async (req, res) => {
  const {
    name,
    mobile,
    email,
    address,
    area,
    joinedDate,
    idType,
    idNumber,
    agent,
    lat,
    long,
  } = req.body;

  try {
    const newCustomer = await CustomerModel.create({
      name,
      mobile,
      email,
      address,
      idproofType: idType, // 'aadhar' | 'pan' | 'voterid' | 'passport'
      idproofNumber: idNumber,
      area,
      joinedDate,
      lat,
      long,
      agent, // Agent ID who added the customer
    });

    res.status(200).json({ message: "Customer added successfully" });
  } catch (error) {
    console.error("Error adding Customer:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Edit Plan
export const editCustomer = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    mobile,
    email,
    address,
    area,
    joinedDate,
    idType,
    idNumber,
    agent,
    lat,
    long,
  } = req.body;

  try {
    const editCustomer = await CustomerModel.findByIdAndUpdate(
      id,
      {
        name,
        mobile,
        email,
        address,
        idproofType: idType, // 'aadhar' | 'pan' | 'voterid' | 'passport'
        idproofNumber: idNumber,
        area,
        joinedDate,
        lat,
        long,
        agent, // Agent ID who added the customer
      },
      { new: true }
    );
    if (!editCustomer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.status(200).json({ message: "Customer updated successfully" });
  } catch (error) {
    console.error("Error updating Customer:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
    // if (role === "admin") {
    // Delete Template
    const deleteCustomer = await CustomerModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteCustomer) {
      return res.status(404).json({ error: "Customer not found" });
    }

    res.status(200).json({ message: "Customer deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting Customer", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateLocation = async (req, res) => {
  const { id } = req.params;
  const { lat, long } = req.body;
  try {
    const updateLocation = await CustomerModel.findByIdAndUpdate(
      id,
      { lat, long },
      { new: true }
    );
    if (!updateLocation) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.status(200).json({ message: "Customer location updated successfully" });
  } catch (error) {
    console.error("Error updating Customer location:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updateStatus = await CustomerModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    if (!updateStatus) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.status(200).json({ message: "Customer status updated successfully" });
  } catch (error) {
    console.error("Error updating Customer status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updatePhoto = async (req, res) => {
  const { id } = req.params;

  if (!req.file) {
    return res.status(400).json({ error: "Image file is required" });
  }

  try {
    const custImg = await CustomerModel.findById(id);
    if (!custImg) return res.status(404).json({ error: "Customer not found" });

    custImg.LocationImg = req.file.filename; // or use full path `uploads/${req.file.filename}`

    await custImg.save();

    res.status(200).json({ message: "Photo uploaded successfully" });
  } catch (error) {
    console.error("Error uploading image:", error);
    res.status(500).json({ error: "Server error" });
  }
};
export const deleteImage = async (req, res) => {
  const { id } = req.params;

  try {
    // 1. Find customer
    const custImg = await CustomerModel.findById(id);
    if (!custImg) {
      return res.status(404).json({ error: "Customer not found" });
    }

    // 2. If an image exists, delete from server
    if (custImg.LocationImg) {
      const imagePath = path.join("./uploads", custImg.LocationImg);

      if (fs.existsSync(imagePath)) {
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.error("Error deleting file:", err);
          } else {
            console.log("File deleted:", imagePath);
          }
        });
      }
    }

    // 3. Clear image reference in DB
    custImg.LocationImg = "";
    await custImg.save();

    return res.status(200).json({ message: "Photo deleted successfully" });
  } catch (error) {
    console.error("Error deleting image:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
