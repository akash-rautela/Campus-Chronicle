# Campus Chronicle - Frontend

A modern React-based frontend application for Campus Chronicle, a comprehensive campus news and information platform. Built with Vite for fast development and optimized production builds.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Multi-role User System**: Admin, User, and Public access levels
- **News Management**: Create, edit, and manage campus news articles
- **News Categories**: Browse news by different categories
- **User Authentication**: Secure login and registration system
- **User Profiles**: Personalized user profile management
- **Image Gallery**: Interactive image gallery showcase
- **News Search & Filter**: Browse latest news with filtering options
- **Contact Management**: Contact form and contact us page
- **About Us**: Information about the campus
- **Video Section**: Latest campus videos
- **Responsive Design**: Mobile-friendly UI with Bootstrap
- **Interactive Maps**: Google Maps integration for campus location
- **Smooth Animations**: React Fast Marquee for dynamic content display

## 🛠 Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Bootstrap 5, CSS3
- **Routing**: React Router DOM 7
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form with Yup validation
- **UI Components**: React Bootstrap, React Icons
- **Utilities**: SweetAlert2 for notifications, React Slick for carousels
- **Maps**: React Google Maps API
- **Code Quality**: ESLint

## 📦 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Backend server running (see Backend directory for setup)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/akash-rautela/Campus-Chronicle.git
   cd Campus-Chronicle/Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (if needed)
   - Create a `.env` file in the Frontend directory
   - Add any required API endpoints and configuration

4. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## 📝 Available Scripts

- **`npm run dev`** - Start development server with hot module reloading
- **`npm run build`** - Generate optimized production build
- **`npm run lint`** - Check code quality with ESLint
- **`npm run preview`** - Preview the production build locally

## 📁 Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── admin/              # Admin dashboard components
│   │   │   ├── AdminContactUs.jsx
│   │   │   ├── AllNews.jsx
│   │   │   └── EditProfile.jsx
│   │   ├── landingPage/        # Public landing page components
│   │   │   ├── Home.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── NewsDetails.jsx
│   │   │   ├── ImageGallery.jsx
│   │   │   ├── AboutUs.jsx
│   │   │   ├── ContactUs.jsx
│   │   │   └── Footer.jsx
│   │   └── user/               # User dashboard components
│   │       ├── Login.jsx
│   │       ├── Registration.jsx
│   │       ├── UserAddNews.jsx
│   │       ├── YourNews.jsx
│   │       └── UserEditProfile.jsx
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   ├── App.css
│   └── index.css
├── public/
│   └── images/                 # Static images
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🎯 Key Components

| Component | Purpose |
|-----------|---------|
| **Navbar** | Main navigation for landing page |
| **Home** | Hero section and featured content |
| **Blog** | News listing and browsing |
| **NewsDetails** | Individual news article view |
| **Login/Registration** | User authentication |
| **UserAddNews** | Create new news article |
| **AdminContactUs** | Manage contact form submissions |
| **ImageGallery** | Display campus images |
| **ContactUs** | Contact form for visitors |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Note**: For backend setup and API documentation, refer to the [Backend README](../Backend/)
