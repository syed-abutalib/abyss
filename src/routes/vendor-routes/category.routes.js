import express from "express";
import { createCategory } from "../../controllers/vendor-controller/category.controller.js";
import { upload } from "../../middleware/upload.js";

const router = express.Router();

router.post("/category", upload.single("image"), createCategory);

export default router;
