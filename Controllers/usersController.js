import UserModel from "../Models/users.js";
import bcrypt from "bcrypt";
export const addUser = async (req, res) => {
  const { name, mobile, username, password, role, area } = req.body;
  const salt = await bcrypt.genSalt(10);
  const hashedpassword = await bcrypt.hash(password, salt);

  // const currentRole = req.headers("role");
  try {
    // if (currentRole === "admin") {
    const newUser = await UserModel.create({
      name,
      mobile,
      username,
      password: hashedpassword,
      role,
      area: area,
    });

    res.status(200).json({ message: "User added successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error adding User:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Edit Plan
// export const editUser = async (req, res) => {
//   const { id } = req.params;
//   const { name, mobile, username, password, role, area } = req.body;
//   // const currentRole = req.headers("role");

//   const salt = await bcrypt.genSalt(10);
//   const hashedpassword = await bcrypt.hash(password, salt);

//   try {
//     // if (currentRole === "admin") {
//     const editUser = await UserModel.findByIdAndUpdate(
//       id,
//       {
//         name,
//         mobile,
//         username,
//         password: hashedpassword,
//         role,
//         areas: area.length === 0 ? ["All"] : area,
//       },
//       { new: true }
//     );
//     if (!editUser) {
//       return res.status(404).json({ error: "User not found" });
//     }
//     res.status(200).json({ message: "User updated successfully" });
//     // } else {
//     //   res.status(403).json({ error: "Unauthorized access" });
//     // }
//   } catch (error) {
//     console.error("Error updating User:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

export const editUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, mobile, username, password, role, area = [] } = req.body;

    /* 1️⃣ get the current user */
    const current = await UserModel.findById(id);
    if (!current) return res.status(404).json({ error: "User not found" });

    /* 2️⃣ decide what to do with the password */
    let newPassword = current.password; // default → unchanged
    if (password && password !== current.password) {
      const looksHashed = /^\$2[aby]\$/.test(password); // very quick bcrypt test
      if (!looksHashed) {
        const salt = await bcrypt.genSalt(10);
        newPassword = await bcrypt.hash(password, salt); // 3️⃣ hash once
      } else {
        newPassword = password; // already a hash, accept as-is
      }
    }

    /* build the update object */
    const update = {
      name,
      mobile,
      username,
      password: newPassword,
      role,
      areas: area.length === 0 ? ["All"] : area,
    };

    await UserModel.findByIdAndUpdate(id, update, { new: true });
    return res.status(200).json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Error updating user:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// // Delete Plan
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  // const currentRole = req.headers("role");
  try {
    // if (currentRole === "admin") {
    // Delete Template
    const deleteUser = await UserModel.findByIdAndUpdate(id, {
      status: "erased",
    });

    if (!deleteUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
    // } else {
    //   res.status(403).json({ error: "Unauthorized access" });
    // }
  } catch (error) {
    console.error("Error deleting User", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
