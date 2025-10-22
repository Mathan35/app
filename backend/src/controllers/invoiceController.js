import { z } from "zod";
import Invoice from "../models/Invoice.js";
import LineItem from "../models/LineItem.js";
import { extractInvoiceData } from "../utils/extractInvoiceData.js";

// ------------------- ZOD SCHEMAS -------------------
const baseInvoiceSchema = z.object({
  supplier_name: z.string().optional(),
  invoice_number: z.string().optional(),
  invoice_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  currency: z.string().optional(),
  subtotal: z.number().optional(),
  total: z.number().optional(),
  status: z.enum(["UPLOADED", "EXTRACTED", "NEEDS_REVIEW", "SAVED"]).optional(),
});

const lineItemSchema = z.array(
  z.object({
    _id: z.string().optional(),
    description: z.string().optional(),
    quantity: z.number().optional(),
    unit_price: z.number().optional(),
    line_total: z.number().optional(),
  })
).optional();

const uploadSchema = baseInvoiceSchema.extend({ lineItems: lineItemSchema });
const updateSchema = z.object({ invoice: baseInvoiceSchema, lineItems: lineItemSchema });

// ------------------- UPLOAD INVOICE -------------------
export const uploadInvoice = async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: "File is required" });

    const extractedData = await extractInvoiceData(file.path);
    const parsed = uploadSchema.safeParse(extractedData);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid extracted data format", errors: parsed.error.format() });
    }

    const { lineItems, ...invoiceData } = parsed.data;

    const invoice = await Invoice.create({
      user_id: req.user._id, // <-- assign user
      file_path: file.path,
      currency: invoiceData.currency || "INR",
      raw_llm_json: extractedData,
      status: "EXTRACTED",
      ...invoiceData,
    });

    // Save line items
    let savedLineItems = [];
    if (lineItems?.length) {
      const itemsToInsert = lineItems.map((item) => ({
        invoice_id: invoice._id,
        description: item.description,
        quantity: item.quantity,
        unit_price: item.unit_price,
        line_total: item.line_total,
      }));
      savedLineItems = await LineItem.insertMany(itemsToInsert);
    }

    res.status(201).json({ ...invoice.toObject(), lineItems: savedLineItems });
  } catch (err) {
    console.error("Upload error:", err);
    next(err);
  }
};

// List invoices for the logged-in user
export const listInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ user_id: req.user._id }).sort({ createdAt: -1 });
    const invoiceIds = invoices.map((inv) => inv._id);

    const allLineItems = await LineItem.find({ invoice_id: { $in: invoiceIds } });
    const result = invoices.map((inv) => ({
      ...inv.toObject(),
      lineItems: allLineItems.filter((li) => li.invoice_id.toString() === inv._id.toString()),
    }));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Get a single invoice for the logged-in user
export const getInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const invoice = await Invoice.findOne({ _id: id, user_id: req.user._id });
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    const lineItems = await LineItem.find({ invoice_id: id });
    res.json({ ...invoice.toObject(), lineItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// Update invoice (only own)
export const updateInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Invalid data", errors: parsed.error.format() });

    const { invoice: invoiceData, lineItems } = parsed.data;
    const existingInvoice = await Invoice.findOne({ _id: id, user_id: req.user._id });
    if (!existingInvoice) return res.status(404).json({ message: "Invoice not found" });

    const updatedInvoice = await Invoice.findByIdAndUpdate(
      id,
      {
        supplier_name: invoiceData.supplier_name ?? existingInvoice.supplier_name,
        invoice_number: invoiceData.invoice_number ?? existingInvoice.invoice_number,
        invoice_date: invoiceData.invoice_date ?? existingInvoice.invoice_date,
        currency: invoiceData.currency ?? existingInvoice.currency,
        subtotal: invoiceData.subtotal ?? existingInvoice.subtotal,
        total: invoiceData.total ?? existingInvoice.total,
        status: existingInvoice.status === "EXTRACTED" ? "SAVED" : existingInvoice.status,
      },
      { new: true }
    );

    if (lineItems?.length) {
      const bulkOps = lineItems
        .filter((item) => item._id)
        .map((item) => ({
          updateOne: { filter: { _id: item._id, invoice_id: id }, update: { ...item } },
        }));
      if (bulkOps.length) await LineItem.bulkWrite(bulkOps);
    }

    const updatedLineItems = await LineItem.find({ invoice_id: id });
    res.json({ ...updatedInvoice.toObject(), lineItems: updatedLineItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
