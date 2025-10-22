import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import router from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import cors from 'cors';

dotenv.config();
connectDB();

const app = express();


app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/uploads", express.static(process.env.UPLOAD_PATH));

app.use("/api/invoices", invoiceRoutes);
app.use("/api/auth", router);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));