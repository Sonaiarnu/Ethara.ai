# Inventory Pro - Order Management System

A simplified but powerful Inventory & Order Management System built with FastAPI, React, and PostgreSQL.

## Features
- **Dashboard**: Real-time overview of products, customers, and orders.
- **Inventory Management**: Track products with unique SKUs and monitor stock levels.
- **Customer Management**: Maintain customer data with unique email constraints.
- **Order System**: Multi-product order creation with automatic stock validation and reduction.
- **Dockerized**: Fully containerized for easy deployment.
- **Responsive UI**: Glassmorphism-inspired premium design.

## Tech Stack
- **Backend**: FastAPI (Python 3.11), SQLAlchemy, PostgreSQL
- **Frontend**: React (Vite), Lucide-React, Axios, Vanilla CSS
- **DevOps**: Docker, Docker Compose

## Prerequisites
- Docker and Docker Compose installed.

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd <repo-folder>
   ```

2. **Configure Environment**:
   The project includes a default `.env` file. You can modify it for your environment.

3. **Run the Application**:
   ```bash
   docker-compose up --build
   ```

4. **Access the Application**:
   - Frontend: [http://localhost](http://localhost)
   - Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## Deployment

### Backend (e.g., Render, Railway, Fly.io)
1. Set the `DATABASE_URL` environment variable to your production PostgreSQL instance.
2. Deploy the `backend` directory using the provided `Dockerfile`.

### Frontend (e.g., Vercel, Netlify)
1. Set `VITE_API_URL` to your production backend URL.
2. Build with `npm run build` and deploy the `dist` folder.
