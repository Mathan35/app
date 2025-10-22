Invoice Uploader Backend
Node.js + Express backend for invoice uploading and LLM extraction.

1. Features

Upload invoice files (PDF/JPG/PNG, ≤10MB)
Call OpenAI LLM for invoice data extraction
Store structured invoice data + raw output in MongoDB

REST APIs:
POST /api/invoices/upload → Upload invoice
GET /api/invoices → List invoices
GET /api/invoices/:id → Invoice details
PUT /api/invoices/:id → Update invoice

2. Setup
cd backend
npm install
cp .env.example .env

Fill .env with:

PORT=5000
MONGO_URI=mongodb://localhost:27017/invoice-uploader
OPENAI_API_KEY=your_openai_api_key
UPLOAD_PATH=uploads

Start server:
node src/server.js

3. Docker
docker-compose up --build backend

Uploads saved in backend/uploads/
MongoDB container runs automatically via Docker Compose

4. Dependencies
express
mongoose
multer
zod
dotenv
openai