import express from "express";
import {
    getProducts,
    getProduct,
    createNewProduct,
    removeProduct
} from "../controllers/products.controller.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProduct);
router.post("/create", createNewProduct);
router.delete("/:id", removeProduct);

export default router;