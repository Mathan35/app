# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy source code
COPY . .

# Create uploads folder
RUN mkdir -p uploads

# Expose backend port
EXPOSE 5000

# Start server
CMD ["node", "src/server.js"]