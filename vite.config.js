import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
    server: {
	        port: 8080, // Change this to your desired port (e.g., 8080 or 443)
	        host: '0.0.0.0', // Ensures that Vite listens on all network interfaces
	    //    open: true, // Optional: Automatically open the browser when you start the app
	     }


})
