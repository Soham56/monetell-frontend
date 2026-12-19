# Monetell — Frontend

<p align="center">
  <strong>Talk to Your Money. Understand Every Rupee.</strong>
</p>

<p align="center">
  The frontend application of Monetell — an AI-powered personal finance platform that helps users track expenses, explore financial insights, and understand their money.
</p>

<p align="center">
  <a href="https://monetell.monetell.workers.dev/">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-Visit_Monetell-16A34A?style=for-the-badge" />
  </a>
  <a href="https://github.com/Soham56/monetell-backend">
    <img src="https://img.shields.io/badge/Backend-Repository-181717?style=for-the-badge&logo=github" />
  </a>
</p>

---

## ✨ Features

- **Financial Dashboard** — Visualize spending patterns, summaries, and trends.
- **Transaction Management** — Explore and filter bank transactions.
- **AI Financial Assistant** — Ask questions about expenses using natural language.
- **Bank Statement Upload** — Upload PDF statements for automatic processing.
- **Responsive Interface** — Access Monetell across desktop and mobile devices.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Framework | React, Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| API Integration | Axios |
| Authentication | Supabase Auth |

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Backend Dependency

The frontend depends on the Monetell backend for API requests, authentication-related operations, financial data, and AI assistant functionality.

**Before starting the frontend locally, make sure the backend is running.**

1. Clone and configure the [Monetell Backend](https://github.com/Soham56/monetell-backend).
2. Follow its README to install dependencies and configure environment variables.
3. Start the backend development server.
4. Configure the frontend API base URL to point to your local backend.

### Frontend Installation

```bash
# Clone the repository
git clone https://github.com/Soham56/monetell-frontend.git

# Navigate to the project
cd monetell-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at the local URL displayed by Vite, typically `http://localhost:5173`.

### Environment Configuration

Configure the required environment variables using the project's `.env.example` file, if available.

Ensure the frontend API base URL points to the running backend instance.

## 🔗 Related Repositories

| Component | Repository |
|---|---|
| Backend | [monetell-backend](https://github.com/Soham56/monetell-backend) |
| Processing Engine | [monetell-python](https://github.com/Soham56/monetell-python) |
| Database Migrations | [monetell-database-migration](https://github.com/Soham56/monetell-database-migration) |

---

<p align="center">
  <strong>Monetell — Talk to Your Money. Understand Every Rupee.</strong>
</p>
