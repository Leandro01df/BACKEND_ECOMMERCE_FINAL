import jwt from "jsonwebtoken";

export const createToken = (data) => {
  return jwt.sign(data, "secret", { expiresIn: "24h" });
};