import express from "express";
import {
  addUser,
  editUser,
  deleteUser,
} from "../Controllers/usersController.js";

const UserRoute = express.Router();

UserRoute.post("/add", addUser);
UserRoute.put("/edit/:id", editUser);
UserRoute.delete("/delete/:id", deleteUser);
// AreaRoute.delete("/delete/:id", delarea);

export default UserRoute;
