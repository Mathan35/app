Invoice Uploader Frontend

React frontend for uploading and reviewing invoices.

1. Features

Upload invoice files with progress bar

Display list of invoices

Edit structured invoice fields inline

Calls backend APIs for upload, fetch, and update

2. Setup
cd frontend
npm install


Run dev server:

npm run dev


App available at http://localhost:5173

3. Docker
docker-compose up --build frontend


Served via nginx in container

Depends on backend API