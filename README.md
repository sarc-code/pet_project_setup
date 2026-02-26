# 🐾 Pet Adoption & Shelter Management System

A modern, production-ready full-stack web application for pet adoption and shelter management, built with Django REST API and React.

> Important: Use the Django (`backend/`) + React (`frontend/`) setup in the **Quick Start** section below. Some legacy Node/Express notes later in this file are deprecated.

## 🛠️ Tech Stack

### Backend
- **Framework:** Django 4.2.7
- **API:** Django REST Framework 3.14.0
- **Authentication:** JWT (djangorestframework-simplejwt)
- **Database:** PostgreSQL
- **Documentation:** drf-spectacular (Swagger/OpenAPI)
- **Deployment:** Gunicorn + Whitenoise

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Routing:** React Router DOM
- **State Management:** React Context API

## ✨ Features

### 🔐 Authentication System
- JWT-based authentication with refresh tokens
- Role-based access control (Admin, Shelter, Adopter)
- Secure password validation and hashing
- Protected routes and API endpoints

### 🐕 Pet Management
- Comprehensive pet listings with detailed information
- Pet photo uploads and management
- Advanced search and filtering capabilities
- Real-time availability status

### 🏢 Shelter Management
- Shelter profile management
- Pet inventory management
- Adoption request processing
- Shelter verification system

### 📋 Adoption Workflow
- Streamlined adoption request process
- Request status tracking and updates
- Communication system between adopters and shelters
- Analytics and reporting dashboard

### 👑 Admin Features
- Complete admin dashboard
- User and shelter management
- System analytics and insights
- Content moderation tools

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 16+
- PostgreSQL 12+
- Git

### 🐍 Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repo-name>/backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # On Windows (PowerShell), you can also run: Copy-Item .env.example .env
   # Edit .env with your PostgreSQL credentials
   ```

5. **Set up database**
   ```bash
   # Create PostgreSQL database
   createdb pet_adoption_db

   # IMPORTANT: Keep the database empty before migrations.
   # Do NOT import postgres_schema.sql before running Django migrations.
    
   # Run migrations
   python manage.py migrate
   ```

6. **Create superuser**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start development server**
   ```bash
   python manage.py runserver 127.0.0.1:5000
   ```

### ⚛️ Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ../frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Set API URL for the Django backend
   # VITE_API_BASE_URL=http://127.0.0.1:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## 🌐 Access Points

- **Frontend Application:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **API Documentation:** http://localhost:5000/api/docs
- **Admin Panel:** http://localhost:5000/admin

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - User profile

### Pets
- `GET /api/pets/` - List all pets (with filtering)
- `GET /api/pets/{id}/` - Get pet details
- `POST /api/pets/` - Add new pet (Shelter)
- `PUT /api/pets/{id}/` - Update pet (Shelter)
- `DELETE /api/pets/{id}/` - Delete pet (Shelter)

### Adoptions
- `GET /api/adoption-requests/my-requests/` - User's adoption requests
- `GET /api/adoption-requests/shelter/` - Shelter's received requests
- `POST /api/adoption-requests/` - Create adoption request
- `PUT /api/adoption-requests/{id}/` - Update request status

### Shelters
- `GET /api/shelters/` - List all shelters
- `GET /api/shelters/{id}/` - Get shelter details
- `PUT /api/shelters/{id}/` - Update shelter info
- `PUT /api/shelters/{id}/verify/` - Verify shelter (Admin)

## 🏗️ Project Structure

```
pet-adoption-clean-version/
├── backend/
│   ├── manage.py              # Django management script
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment variables template
│   ├── pet_adoption/         # Django project settings
│   │   ├── settings.py       # Main Django settings
│   │   ├── urls.py          # Main URL routing
│   │   └── utils/           # Utility modules
│   ├── users/               # User management app
│   ├── pets/                # Pet management app
│   ├── shelters/            # Shelter management app
│   ├── adoptions/           # Adoption requests app
│   └── notifications/        # Notification system app
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── contexts/       # React Context providers
│   │   └── services/       # API service layer
│   ├── public/             # Static assets
│   ├── package.json       # Node.js dependencies
│   └── .env.example      # Frontend environment template
├── .gitignore              # Git ignore rules
└── README.md              # This file
```

## 🔧 Environment Variables

### Backend (.env)
```bash
# Security
SECRET_KEY=your-secret-key-here-change-in-production
DEBUG=True

# Database Configuration
DB_NAME=pet_adoption_db
DB_USER=postgres
DB_PASSWORD=your-database-password
DB_HOST=localhost
DB_PORT=5432

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
CORS_ALLOW_CREDENTIALS=True

# Allowed Hosts
ALLOWED_HOSTS=localhost,127.0.0.1,0.0.0.0
```

### Frontend (.env)
```bash
# API Configuration
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

## 📸 Screenshots

*Add screenshots of your application here*

### Authentication Flow
- Login page with modern UI
- Registration form with validation
- User profile management

### Pet Management
- Pet browsing gallery
- Detailed pet information
- Search and filtering interface

### Dashboard
- User dashboard with statistics
- Shelter management interface
- Admin analytics panel

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow PEP 8 for Python code
- Use ESLint for JavaScript code
- Write meaningful commit messages
- Add tests for new features
- Update documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Django REST Framework** for the powerful API framework
- **React** for the modern frontend framework
- **Tailwind CSS** for the utility-first CSS framework
- **PostgreSQL** for the reliable database system
- **Vite** for the fast development build tool

## 📞 Support

For support, please:
- Open an issue in the GitHub repository
- Check the [API documentation](http://localhost:5000/api/docs)
- Review the troubleshooting section in the wiki

## 🚀 Deployment

### Production Deployment

The application is designed for easy deployment:

1. **Backend Deployment**
   - Use Gunicorn as WSGI server
   - Configure PostgreSQL database
   - Set environment variables
   - Use Nginx as reverse proxy

2. **Frontend Deployment**
   - Build the React application
   - Serve static files with Nginx
   - Configure API endpoints

3. **Docker Deployment**
   - Use provided Dockerfile
   - Configure environment variables
   - Deploy with Docker Compose

---

**Built with ❤️ for pet lovers and animal shelters** 🐾

## � Project Statistics

- **Backend Apps:** 5 (users, pets, shelters, adoptions, notifications)
- **API Endpoints:** 20+
- **Frontend Components:** 15+
- **Database Models:** 8
- **Authentication:** JWT-based
- **File Upload:** Pet images support
- **Real-time Features:** Notifications and updates

### Authentication & Authorization
- JWT-based authentication system
- Role-based access control (Admin, Shelter, Adopter)
- Secure password hashing with bcrypt
- Protected routes and API endpoints

### User Features
- Browse pets with advanced filtering
- View detailed pet information
- Submit adoption requests
- Track adoption status
- User profile management
- Notifications system

### Shelter Management
- Add/edit/delete pets
- Upload pet images
- Manage adoption requests
- Approve/reject requests
- Shelter profile management
- Dashboard with statistics

### Admin Features
- User management
- Shelter verification system
- System analytics dashboard
- Monitor platform activity

### UI/UX
- Modern dark theme design
- Glassmorphism effects
- Responsive design
- Animated interactions
- Skeleton loaders
- Toast notifications

## 🛠 Tech Stack

### Frontend
- **React 18** with functional components and hooks
- **Vite** for fast development
- **Tailwind CSS** with custom dark theme
- **React Router** for navigation
- **React Query** for server state management
- **Framer Motion** for animations
- **Axios** for API calls
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database with Sequelize ORM
- **JWT** for authentication
- **Multer** for file uploads
- **Joi** for input validation
- **Helmet** for security headers
- **Rate limiting** for API protection

## 📁 Project Structure

```
pet-adoption-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utility functions
│   │   └── main.jsx       # App entry point
│   ├── package.json
│   └── vite.config.js
├── server/                # Node.js backend
│   ├── config/           # Database configuration
│   ├── middleware/       # Express middleware
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── uploads/         # File upload directory
│   ├── index.js         # Server entry point
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🗄 Database Schema

### Users Table
- id (UUID, Primary Key)
- name, email, password
- role (admin, shelter, adopter)
- phone, address, profileImage
- isVerified, timestamps

### Shelters Table
- id (UUID, Primary Key)
- name, email, phone, address
- description, website, logo
- verified, userId (FK)
- timestamps

### Pets Table
- id (UUID, Primary Key)
- name, species, breed, age
- gender, size, color, description
- status (available, pending, adopted)
- images (JSON array)
- shelterId (FK), timestamps

### Adoption Requests Table
- id (UUID, Primary Key)
- status (pending, approved, rejected)
- message, requestDate, decisionDate
- userId (FK), petId (FK)
- timestamps

### Notifications Table
- id (UUID, Primary Key)
- title, message, type
- isRead, userId (FK)
- timestamps

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd pet-adoption-platform
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Environment Setup**

**Backend (.env)**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pet_adoption_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=development
UPLOAD_PATH=uploads
MAX_FILE_SIZE=5242880
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```env
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

4. **Database Setup**
```bash
# Create PostgreSQL database
createdb pet_adoption_db

# Start the backend server (will auto-sync database)
cd server
npm run dev
```

5. **Start the application**
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run server  # Backend on port 5000
npm run client  # Frontend on port 3000
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/notifications` - Get notifications

### Shelters
- `GET /api/shelters` - Get all shelters
- `GET /api/shelters/:id` - Get shelter details
- `POST /api/shelters` - Create shelter
- `PUT /api/shelters/:id` - Update shelter
- `PUT /api/shelters/:id/verify` - Verify shelter

### Pets
- `GET /api/pets` - Get pets with filters
- `GET /api/pets/:id` - Get pet details
- `POST /api/pets` - Add new pet
- `PUT /api/pets/:id` - Update pet
- `DELETE /api/pets/:id` - Delete pet

### Adoptions
- `GET /api/adoptions` - Get adoption requests
- `POST /api/adoptions/:petId` - Submit adoption request
- `PUT /api/adoptions/:id/status` - Update request status

## 🎨 UI Components

### Dark Theme
- Primary colors: Charcoal (#1a1f2e), Navy (#2d3748)
- Accent colors: Blue (#3b82f6), Green (#10b981)
- Glassmorphism effects with backdrop blur

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts

### Animations
- Page transitions with Framer Motion
- Hover effects and micro-interactions
- Loading skeletons and spinners

## 🔐 Security Features

- JWT authentication with expiration
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS configuration
- Security headers with Helmet
- File upload restrictions

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build

# Start production server
cd ../server
npm start
```

### Environment Variables
Ensure all environment variables are set in production:
- Database connection details
- JWT secret key
- File upload configuration
- CORS settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for pets and their future families**
=======
# Online-Pet-Adoption-and-Shelter-Management-Portal_Feb_Batch-8_2026
>>>>>>> 34920c4fe3ff328e5675a0a8ad53f9b03539f9f6
