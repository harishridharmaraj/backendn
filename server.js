import express from "express";
import * as dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { auth } from "./Middleware/auth.js";
import bodyParser from "body-parser";
import CustomerRoute from "./Routes/customersRoute.js";
import SchemesRoute from "./Routes/schemesRoute.js";
import SchemeModel from "./Models/schemes.js";
import CustomerModel from "./Models/customers.js";
import UserModel from "./Models/users.js";
import PaymentModel from "./Models/payments.js";
import UserRoute from "./Routes/usersRoute.js";
import PaymentRoute from "./Routes/paymentsRoute.js";
import AreaRoute from "./Routes/areaRoute.js";
import AreaModel from "./Models/area.js";
import CustSchemeRoute from "./Routes/custScheme.js";
import cron from "node-cron";
import CustSchemeModel from "./Models/customerSchemes.js";
import { jwtDecode } from "jwt-decode";
import AssetRoute from "./Routes/assetRoute.js";
import AssetModel from "./Models/asset.js";
import DesignsRoute from "./Routes/designsRoute.js";


const app = express();
app.use(
  cors({
    origin: ["https://sakthi.mapsapp.in", "http://localhost:3000"],
    allowedHeaders: ["auth-token", "Content-Type", "userId", "role"],
    credentials: true,
  })
);
dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));

// Routes

app.use("/customers", auth, CustomerRoute);
app.use("/payments", auth, PaymentRoute);
app.use("/schemes", auth, SchemesRoute);
app.use("/users", auth, UserRoute);
app.use("/area", auth, AreaRoute);
app.use("/asset",  AssetRoute);
app.use("/custscheme", auth, CustSchemeRoute);
app.use("/designs", auth, DesignsRoute);

app.get("/userdata", auth, async (req, res) => {
  const decodedToken = jwtDecode(req.headers["auth-token"]);
  const checkrole = decodedToken.role;
  const checkuserId = decodedToken.userId;

  if (
    checkrole === req.headers["role"] &&
    checkuserId === req.headers["userid"]
  ) {
    // console.log("Token is valid");
  } else {
    console.log("Token is invalid");
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const schemes = await SchemeModel.find();

    const customers = await CustomerModel.find()
      .populate("area agent")
      .populate({
        path: "scheme",
        populate: [
          { path: "added_by", model: "users" },
          { path: "paymentsId", model: "payments" },
          { path: "customerId", model: "customers" },
        ],
      })
      .exec();
    const users = await UserModel.find().populate("areas");
    // populate designs and agents inside designs
    const assets = await AssetModel.find()
          .populate({
        path: "designs",
        populate: [
          { path: "agent", model: "users" },
        ],
      })
      .exec();
    const payments = await PaymentModel.find().populate(
      "schemeId agentId customerId"
    );
    const areas = await AreaModel.find();
    const custSchemes = await CustSchemeModel.find()
      // .populate("schemeId")
      // .populate("customerId");
      .populate([
        { path: "schemeId", model: "schemes" },
        { path: "customerId", model: "customers" },
        { path: "paymentsId", model: "payments" },
        { path: "added_by", model: "users" },
      ]);
    const userData = [
      {
        schemes,
        customers,
        users,
        payments,
        areas,
        assets,
        custSchemes,
      },
    ];

    res.status(200).json(userData);
  } catch (error) {
    console.error("Error fetching user data:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// app.get("/test", async (req, res) => {
//   try {
//     const schemes = await SchemeModel.find();

//     const customers = await CustomerModel.find()
//       .populate("area scheme")
//       .populate({
//         path: "scheme.customerId",
//         model: "customers",
//       })
//       .populate({
//         path: "scheme.paymentsId",
//         model: "payments",
//       })
//       .populate({
//         path: "scheme.added_by",
//         model: "users",
//       });

//     const users = await UserModel.find().populate("areas");

//     const payments = await PaymentModel.find().populate(
//       "schemeId agentId customerId"
//     );

//     const custSchemes = await CustSchemeModel.find()
//       // .populate("schemeId")
//       // .populate("customerId");
//       .populate([
//         { path: "schemeId", model: "schemes" },
//         { path: "customerId", model: "customers" },
//         { path: "paymentsId", model: "payments" },
//         { path: "added_by", model: "users" },
//       ]);
//     const userData = [
//       {
//         schemes: schemes,
//         customers: customers,
//         users: users,
//         payments: payments,
//         custSchemes: custSchemes,
//       },
//     ];
//     // console.log(Schemes);
//     // res.status(200).send(user);
//     res.status(200).json(userData);
//   } catch (error) {
//     console.error("Error fetching user data:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });
app.post("/login", async (req, res) => {
  const { username, pass } = req.body;
  // console.log(username, pass);
  try {
    const user = await UserModel.findOne({ username: username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(pass, user.password);
    // const isPasswordValid = pass === user.password;

    if (!isPasswordValid) {
      return res.status(402).json({ error: "Invalid password" });
    }
    const token = jwt.sign(
      {
        username: user.username,
        role: user.role,
        user_name: user.name,
        userId: user._id,
      },
      process.env.secret_key,
      { expiresIn: "48h" }
    );

    res.status(200).json({
      authTokens: token,
      username: user.username,
      role: user.role,
      user_name: user.name,
      userId: user._id,
    });
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.put("/updatebill", async (req, res) => {
  try {
    // fetch all customer–scheme documents
    const custSchemes = await CustSchemeModel.find();

    // mark each as unpaid
    for (const scheme of custSchemes) {
      scheme.paymentStatus = "unpaid";
      await scheme.save();
    }

    // send success response
    res.status(200).json({ message: "All bills marked as unpaid" });
  } catch (error) {
    console.error("Error updating bills:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

cron.schedule(
  "0 0 1 * *",
  async () => {
    try {
      const schemes = await CustSchemeModel.find();
      for (const s of schemes) {
        s.paymentStatus = "unpaid";
        await s.save();
      }
    } catch (err) {
      console.error("Error in monthly reset:", err);
    }
  },
  {
    timezone: "Asia/Kolkata",
  }
);
const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB is connected");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });
