import express from "express";
import { uploadInvoice, listInvoices, getInvoice, updateInvoice } from "../controllers/invoiceController.js";
import { handleFileUpload } from "../middleware/fileUploadValidation.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/upload", protect, handleFileUpload("file"), uploadInvoice);
router.get("/", protect, listInvoices);
router.get("/:id", protect, getInvoice);
router.put("/:id", protect, updateInvoice);

export default router;
