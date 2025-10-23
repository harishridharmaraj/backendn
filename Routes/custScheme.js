import express from "express";
import {
  addCustScheme,
  updateScheme,
} from "../Controllers/custSchemeController.js";

const CustSchemeRoute = express.Router();

CustSchemeRoute.post("/add/:id", addCustScheme);
CustSchemeRoute.put("/update/:id", updateScheme);
// AreaRoute.delete("/delete/:id", delarea);

export default CustSchemeRoute;
