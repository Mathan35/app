import fs from "fs";
import path from "path";
import Tesseract from "tesseract.js";
import { fromPath } from "pdf2pic";
import { OpenAIProvider } from "./llmProviders/openAIProvider.js"; // plug-in provider

const getFileExtension = (filePath) => path.extname(filePath).toLowerCase();

// Factory to get the LLM provider (can add env-based selection)
const getLLMProvider = () => new OpenAIProvider();

export const extractInvoiceData = async (filePath) => {
  try {
    const ext = getFileExtension(filePath);
    let extractedText = "";

    if (ext === ".pdf") {
      console.log("📄 Converting PDF to images and extracting text...");
      const pdf2pic = fromPath(filePath, {
        density: 150,
        format: "png",
        width: 1200,
        height: 1600,
        savePath: "./temp",
        saveFilename: "page",
      });

      const pages = await pdf2pic.bulk(-1, true);
      for (const page of pages) {
        const { data } = await Tesseract.recognize(page.path, "eng");
        extractedText += "\n" + data.text;
        fs.unlinkSync(page.path);
      }
    } else if ([".png", ".jpg", ".jpeg"].includes(ext)) {
      console.log("🖼️ Extracting text from image...");
      const { data } = await Tesseract.recognize(filePath, "eng");
      extractedText = data.text;
    } else {
      throw new Error("Unsupported file type. Only PDF, PNG, JPG are supported.");
    }

    const prompt = `
      You are an AI that extracts structured invoice data from scanned invoices.
      Return only a valid JSON object in the following structure:

      {
        "invoice_number": string,
        "invoice_date": string (YYYY-MM-DD),
        "supplier_name": string,
        "currency": string,
        "subtotal": number,
        "total": number,
        "lineItems": [
          {
            "description": string,
            "quantity": number,
            "unit_price": number,
            "line_total": number
          }
        ]
      }

      Invoice text:
      """${extractedText}"""
    `;

    const provider = getLLMProvider();
    return await provider.extractInvoice(prompt);
  } catch (err) {
    console.error("❌ Error extracting invoice data:", err);
    return { error: "Failed to extract invoice data", details: err.message };
  }
};