# Netflix Clone

A modern Netflix clone built with React and Vite, featuring user authentication and movie browsing using the TMDB API.

## Features

- 🔐 User Authentication (Sign Up & Sign In)
- 🎬 Movie Display from TMDB API
- 🎨 Netflix-inspired UI Design
- ⚡ Fast Loading with Code Splitting
- 📱 Responsive Design
- 🔒 Protected Routes

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Sign Up**: Create a new account with your email, username, and password
2. **Sign In**: Login with your registered email and password
3. **Browse Movies**: View popular movies on the home page
4. **Sign Out**: Click the "Sign Out" button in the navbar

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx    # Route protection component
├── context/
│   └── AuthContext.jsx       # Authentication context
├── pages/
│   ├── Login.jsx             # Login page
│   ├── Signup.jsx            # Signup page
│   ├── Home.jsx              # Home page with movies
│   ├── Auth.css              # Auth page styles
│   └── Home.css              # Home page styles
├── App.jsx                   # Main app component with routing
└── main.jsx                  # Entry point
```

## Technologies Used

- React 19
- React Router DOM
- Vite
- TMDB API
- CSS3

## Notes

- User data is stored in localStorage (frontend only)
- The app uses the TMDB API for movie data
- Images are lazy-loaded for better performance
- Code splitting is implemented for faster initial load
