import express from "express";
import { sellerLogin } from "../controller/sellerController.js";
import authSeller from "../middlewares/authSeller.js";

const sellerRouter = express.Router();

sellerRouter.post("/login", sellerLogin);
sellerRouter.get("/is-auth", authSeller, sellerLogin);
sellerRouter.get("/logout", sellerLogin);

export default sellerRouter;
