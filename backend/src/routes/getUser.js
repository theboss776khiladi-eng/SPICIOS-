import { Router } from "express";
import { User } from "../models/User.model.js";
import { ProductRegister } from "../models/Products.model.js";

const getUser = Router();

getUser.get("/user", async (req, res, next) => {
  try {
    const user = await User.findOne({ phone: "9931238264" });
    res.cookie("email", user.email);
    res.status(200).json({ success: true, users: user });
  } catch (error) {
    res.status(404).json({ message: "internal server error", error });
  }
});
getUser.get("/products", async (req, res, next) => {
  const products = await ProductRegister.find();
  console.log(req.cookies.email);
  res.status(200).json({ success: true, products: products });
});

export default getUser;
