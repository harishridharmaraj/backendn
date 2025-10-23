import express from "express";
import upload from "../Middleware/multer.js";
import { addDesigns, deleteDesigns,editDesigns,updateDesignPhoto,updateLocation,updateDesign } from "../Controllers/designsController.js";

const DesignsRoute = express.Router();

DesignsRoute.post("/add", addDesigns);
DesignsRoute.post("/edit/:id", editDesigns); // Assuming edit is handled by the same function
DesignsRoute.post("/delete/:id", deleteDesigns);
DesignsRoute.put("/photo/:id", upload.single("image"), updateDesignPhoto);
DesignsRoute.put("/location/:id", updateLocation);
DesignsRoute.put("/update/:id", updateDesign);

export default DesignsRoute;
