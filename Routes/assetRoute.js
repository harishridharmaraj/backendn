import express from "express";
import { addAsset, deleteAsset,editAsset,updateAsset } from "../Controllers/assetController.js";

const AssetRoute = express.Router();

AssetRoute.post("/add", addAsset);
AssetRoute.post("/edit/:id", editAsset); 
AssetRoute.post("/delete/:id", deleteAsset);
AssetRoute.put("/update/:id", updateAsset);


export default AssetRoute;