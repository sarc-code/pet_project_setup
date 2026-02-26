# Pet Adoption Platform - Frontend

A modern React-based frontend application for an Online Pet Adoption and Shelter Management System.

## Features

### Core Functionality
- **Multi-role Authentication**: Support for adopters, shelter staff, and admins
- **Pet Browsing**: Advanced search and filtering for available pets
- **Adoption Requests**: Complete adoption workflow with status tracking
- **Shelter Management**: Pet management and adoption request processing
- **Admin Dashboard**: System oversight and user management

### Technical Features
- **Modern React**: Functional components with hooks
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Protected Routes**: Role-based access control
- **API Integration**: Axios-based communication with backend
- **State Management**: React Context API for authentication
- **Toast Notifications**: User-friendly feedback system

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── PetCard.jsx
│   ├── ProtectedRoute.jsx
│   └── LoadingSpinner.jsx
├── contexts/           # React contexts
│   └── AuthContext.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── BrowsePets.jsx
│   ├── PetDetails.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── user/
│   ├── shelter/
│   ├── admin/
│   ├── Unauthorized.jsx
│   └── NotFound.jsx
├── services/           # API services
│   └── api.js
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Environment Setup

Create a `.env` file in the `frontend` root directory (same level as `package.json`):
```
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000` (configured in `vite.config.js`).

### Production Build

Create a production build:
```bash
npm run build
```

## Key Components

### Authentication System
- JWT token-based authentication
- Role-based access control (adopter, shelter, admin)
- Protected routes with automatic redirect
- Token persistence and validation

### Pet Management
- Dynamic pet cards with image galleries
- Advanced filtering (species, breed, age, gender, size)
- Detailed pet information pages
- Medical records display
- Adoption request submission

### Dashboard Systems
- **User Dashboard**: Adoption requests and notifications
- **Shelter Dashboard**: Pet management and request processing
- **Admin Dashboard**: System overview and user management

### UI/UX Features
- Responsive design for all screen sizes
- Loading states and error handling
- Toast notifications for user feedback
- Modern, clean interface with Tailwind CSS
- Accessible navigation and form components

## API Integration

The frontend is designed to work with a RESTful API. Key endpoints include:

- Authentication: `/api/auth/*`
- Pets: `/api/pets/*`
- Adoption Requests: `/api/adoption-requests/*`
- Shelters: `/api/shelters/*`
- Users: `/api/admin/users/*`
- Notifications: `/api/notifications/*`

## Technologies Used

- **React 18**: Modern React with functional components
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **React Hot Toast**: Notification system

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the existing code style
2. Use functional components and hooks
3. Implement proper error handling
4. Add loading states for async operations
5. Ensure responsive design

## License

This project is licensed under the MIT License.
