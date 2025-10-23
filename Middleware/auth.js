import jwt from "jsonwebtoken";
import * as dotenv from "dotenv";
dotenv.config();
export const auth = (req, res, next) => {
  try {
    const token = req.header("auth-token");

    if (!token) {
      return res.status(401).send({ error: "Access denied" });
    }
    // while verifying all token, i need to verify role and userId too

    const jwts = jwt.verify(token, process.env.secret_key);

    next();
  } catch (err) {
    res.status(401).send({ error: err.message });
  }
};
