# Use official Node.js image
FROM node:18

# Set working directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code
COPY . .

# Expose the default Express Gateway port
EXPOSE 8080

# Start the server
CMD ["node", "server.js"]
