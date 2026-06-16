# Use a lightweight Node.js 18 image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json (if available)
# This is done before copying the rest of the code to leverage Docker cache
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Expose the standard port for UI frameworks (React/Next.js default)
EXPOSE 3000

# The standard command to start a local development server
# Note: This requires a "dev" script in package.json to function
CMD ["npm", "run", "dev"]