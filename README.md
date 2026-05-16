# 🏗️ Modern Construction Corporate Portfolio & CMS

A high-performance, premium, and full-stack web application designed for construction and architectural firms. This project features a stunning React-based frontend and a robust Laravel-powered administrative backend for real-time content management.

![Header Image](https://images.unsplash.com/photo-1541913054-2199f1649645?auto=format&fit=crop&q=80&w=2070)

## 🚀 Overview

This application serves as a professional brand ambassador for a construction company. It doesn't just showcase work; it provides a seamless experience for potential clients through its project gallery, service listings, and integrated contact system. The custom-built CMS allows administrators to manage every aspect of the site without touching a single line of code.

## ✨ Key Features

### 💻 Frontend (Public Website)
- **Premium Aesthetics:** Modern design with glassmorphism effects, smooth animations, and high-quality imagery.
- **Dynamic Content:** Projects and Services are fetched in real-time from the backend API.
- **Mobile-First Design:** Fully responsive navigation with a custom side-drawer for better mobile UX.
- **SEO Optimized:** Meta tags, OpenGraph support, and semantic HTML for better search engine ranking.
- **Interactive Modals:** Detailed project and service views without leaving the page.

### 🔐 Backend & Admin CMS
- **Secure Authentication:** Protected admin panel using Laravel Sanctum (Token-based).
- **Real-time Dashboard:** Track project counts and unread inquiries at a glance.
- **Project Management:** Full CRUD operations including secure image file uploads.
- **Services Management:** Dynamic service management with customizable icons.
- **Inquiry Inbox:** Manage client messages directly from the dashboard with "Mark as Read" functionality.

## 🛠️ Tech Stack

- **Frontend:** React.js, Tailwind CSS, Lucide Icons, Axios, React Router.
- **Backend:** Laravel 11, PHP 8.2+, MySQL.
- **Security:** Laravel Sanctum, CORS Management.
- **API Style:** RESTful API with JSON responses.

## 📂 Project Structure

```bash
├── frontend/        # React + Vite Application
├── backend/         # Laravel 11 API Framework
└── README.md        # Documentation
```

## ⚙️ Installation & Setup

### Backend (Laravel API)
1. Navigate to the backend folder: `cd backend`
2. Install dependencies: `composer install`
3. Copy environment file: `cp .env.example .env`
4. Configure your database in `.env`
5. Generate app key: `php artisan key:generate`
6. Run migrations & seeders: `php artisan migrate --seed`
7. Start server: `php artisan serve`

### Frontend (React)
1. Navigate to the frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Configure API URL in `.env`: `VITE_API_URL=http://localhost:8000/api`
4. Start development server: `npm run dev`

## 👤 Admin Access (Default)
- **Email:** `admin@construction.com`
- **Password:** `password123`

---

Developed with ❤️ for Modern Engineering.
