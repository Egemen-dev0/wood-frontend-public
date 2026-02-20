# Stage 1: Build the React application
FROM node:20-alpine AS build

WORKDIR /app

# Add build arguments for Vite
ARG VITE_CLIENT_ID
ARG VITE_AUTHORIZED_CREATOR_EMAIL
ARG VITE_ROLE_CREATOR

# Set them as environment variables so Vite can see them during 'npm run build'
ENV VITE_CLIENT_ID=$VITE_CLIENT_ID
ENV VITE_AUTHORIZED_CREATOR_EMAIL=$VITE_AUTHORIZED_CREATOR_EMAIL
ENV VITE_ROLE_CREATOR=$VITE_ROLE_CREATOR

# Install dependencies first (utilizing Docker cache)
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the source code and build
COPY . .
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:stable-alpine

# Copy the build output to Nginx's html directory
COPY --from=build /app/dist /usr/share/nginx/html

# Copy our custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
