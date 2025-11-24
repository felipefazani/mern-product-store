import express from "express";
import { getProduct, deleteProduct, getAllProducts, updateProduct } from "../controllers/product.controller.js";


const router = express.Router();

router.post("/", getProduct);
router.get("/", getAllProducts);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct); 

export default router;