import express from "express";
import { addArea, deleteArea } from "../Controllers/areaController.js";

const AreaRoute = express.Router();

AreaRoute.post("/add", addArea);
AreaRoute.delete("/delete/:id", deleteArea);

export default AreaRoute;
