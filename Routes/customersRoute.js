import express from "express";
import {
  addCustomer,
  editCustomer,
  deleteCustomer,
  updateLocation,
  updateStatus,
  updatePhoto,
  deleteImage,
} from "../Controllers/customersController.js";
import upload from "../Middleware/multer.js";

const CustomerRoute = express.Router();

CustomerRoute.post("/add", addCustomer);
CustomerRoute.put("/edit/:id", editCustomer);
CustomerRoute.delete("/delete/:id", deleteCustomer);
CustomerRoute.put("/location/:id", updateLocation);
CustomerRoute.put("/updatestatus/:id", updateStatus);
CustomerRoute.put("/photo/:id", upload.single("image"), updatePhoto);
CustomerRoute.put("/deleteimage/:id", deleteImage);
// AreaRoute.delete("/delete/:id", delarea);

export default CustomerRoute;
