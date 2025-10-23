import express from "express";
import { addSchemes, deleteSchemes } from "../Controllers/schemesController.js";

const SchemesRoute = express.Router();

SchemesRoute.post("/add", addSchemes);
SchemesRoute.delete("/delete/:id", deleteSchemes);

export default SchemesRoute;
