# E-Commerce Frontend Portfolio Project

This is a specialized frontend repository designed for portfolio purposes. It showcases a modern, responsive e-commerce user interface built with high engineering standards.

## Project Purpose & Context

- **Portfolio-Ready:** This version has been decoupled from the production backend and scrubbed of sensitive configuration data to be safe for public viewing.
- **Architectural Showcase:** Demonstrates clean React patterns, state management with Redux, and modern styling using shadcn/ui.
- **Visual Prototype:** While the API endpoints are configured to be modular, this repository serves as a functional UI/UX prototype rather than a "plug-and-play" live store.

## Tech Stack

- **Framework:** React (Vite)
- **Language:** JavaScript (ES6+)
- **State Management:** Redux with Redux Thunk & Middleware
- **Styling:** Tailwind CSS + [shadcn/ui](https://ui.shadcn.com/)
- **Components:** Radix UI primitives
- **Icons:** Lucide React
- **Authentication:** Google OAuth2 Integration (Configurable)

## Key Features

- **Responsive Design:** Fully optimized for mobile, tablet, and desktop.
- **Modern UI:** Clean, boutique-style catalog display replacing older DaisyUI styles with polished shadcn/ui components.
- **Dynamic Shopping Cart:** Persistent cart management with local storage and Redux synchronization.
- **Multi-step Checkout:** Complete flow for both registered users and guest checkout.
- **Security Ready:** 3D Secure payment integration simulation.
- **Consent Management:** Built-in GDPR/KVKK compliant cookie consent banner and script loader.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   *Note: Edit the `.env` file with your own placeholders if you wish to point it to a mock backend.*

### Running the Project

```bash
npm run dev
```
The application will be available at `http://localhost:8080`.

## Architecture & Best Practices

- **DRY (Don't Repeat Yourself):** Centralized API management in `src/ApiRelated/` and URL constants in `src/Util/constantURLs.jsx`.
- **KISS (Keep It Simple, Stupid):** Modular component structure for easy maintainability.
- **SOLID Principles:** Decoupled logic (Actions/Reducers) from UI components.
- **Environment Driven:** All sensitive endpoints and tracking IDs are managed via Vite environment variables.

---

*This project was developed by Egemen Keskin as a showcase of modern Frontend Engineering capabilities.*
