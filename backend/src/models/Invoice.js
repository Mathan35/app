// models/Invoice.js
import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // <-- new
    file_path: { type: String, required: true },

    // Invoice fields extracted
    supplier_name: { type: String, default: null },
    invoice_number: { type: String, default: null },
    invoice_date: { type: String, default: null },
    currency: { type: String, default: "INR" },
    subtotal: { type: Number, default: null },
    total: { type: Number, default: null },

    // Status
    status: {
      type: String,
      enum: ["UPLOADED", "EXTRACTED", "NEEDS_REVIEW", "SAVED"],
      default: "UPLOADED",
    },

    raw_llm_json: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
