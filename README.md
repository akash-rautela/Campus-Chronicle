# Campus Chronicle

[![GitHub](https://img.shields.io/badge/github-Campus--Chronicle-blue?logo=github)](https://github.com/akash-rautela/Campus-Chronicle)
[![Node.js](https://img.shields.io/badge/node-%3E%3D14.0.0-green)]()
[![React](https://img.shields.io/badge/react-19.1.0-blue?logo=react)]()
[![Express.js](https://img.shields.io/badge/express-5.1.0-black?logo=express)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

**Campus Chronicle** is a comprehensive full-stack web application for managing and sharing campus news, events, and information. It provides users with a seamless platform to read, create, and manage campus-related content with role-based access control.

---

## 🌟 Features

### For All Users
- 📰 **Browse Campus News**: Read latest campus news articles
- 🗂️ **Category Filtering**: Filter news by different categories
- 📸 **Image Gallery**: View campus photos and media
- 🎬 **Video Section**: Watch campus-related videos
- 🗺️ **Campus Location**: Interactive Google Maps integration
- 📝 **Contact Form**: Get in touch with campus administration
- ℹ️ **About Us**: Learn about the campus

### For Registered Users
- ✍️ **Create News**: Publish personal news articles
- 📋 **Manage Articles**: Edit and delete your published news
- 👤 **Profile Management**: Update personal information
- 📰 **News Dashboard**: View all your published articles

### For Administrators
- 🛡️ **Admin Dashboard**: Manage all campus content
- 📊 **Content Moderation**: Review and manage all news articles
- 👥 **User Management**: Oversee registered users
- 💬 **Contact Management**: Review contact form submissions
- 🔧 **System Administration**: Full platform control

---

## 🏗️ Project Structure

```
Campus-Chronicle/
├── Backend/                    # Node.js + Express API server
│   ├── index.js               # Server entry point
│   ├── package.json
│   ├── dbConfig/
│   │   └── db.js              # Database configuration
│   ├── model/
│   │   └── table.js           # Database models
│   ├── route/
│   │   └── userRoute.js       # API routes
│   └── uploads/               # User uploaded files
│
├── Frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── App.jsx
│   │   ├── main.jsx           # Entry point
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
└── README.md                   # This file
```

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Database**: SQL-based (configured in dbConfig)
- **File Upload**: Multipart form data handling

### Frontend
- **UI Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM 7
- **Styling**: Bootstrap 5 + CSS3
- **HTTP Client**: Axios
- **Form Validation**: React Hook Form + Yup
- **UI Components**: React Bootstrap, React Icons
- **Maps**: React Google Maps API
- **Notifications**: SweetAlert2

---

## 📋 Prerequisites

- **Node.js**: v14 or higher
- **npm** or **yarn**: Package manager
- **Database**: Configured database system (MySQL, PostgreSQL, etc.)
- **Google Maps API Key**: For map integration

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/akash-rautela/Campus-Chronicle.git
cd Campus-Chronicle
```

### 2. Backend Setup
```bash
cd Backend
npm install
# Configure database in dbConfig/db.js
npm start
```

The backend server will run on `http://localhost:5000` (or configured port)

### 3. Frontend Setup
```bash
cd ../Frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

---

## 📝 Available Commands

### Backend
- **`npm start`** - Start the express server
- **`npm run dev`** - Start with nodemon (auto-reload)

### Frontend
- **`npm run dev`** - Start development server with HMR
- **`npm run build`** - Create production-optimized build
- **`npm run lint`** - Run ESLint code quality checks
- **`npm run preview`** - Preview production build

---

## 📚 Documentation

- **[Frontend Documentation](Frontend/README.md)** - React frontend setup and structure
- **Backend Documentation** - API endpoints and configuration (coming soon)

---

## 🔐 Authentication & Authorization

- **Public Routes**: Home, Blog, News Details, Gallery, Videos, About, Contact
- **User Routes**: Login, Registration, News Management, Profile
- **Admin Routes**: Dashboard, Content Management, User Management, Contact Management

---

## 🗄️ Database Schema

The application uses relational database with tables for:
- Users (registration, authentication)
- News Articles (news content)
- Categories (news categories)
- Contacts (contact form submissions)
- Galleries (image/video content)

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Make** your changes
4. **Commit** your changes (`git commit -m 'Add AmazingFeature'`)
5. **Push** to the branch (`git push origin feature/AmazingFeature`)
6. **Open** a Pull Request

Please ensure your code:
- Follows the existing code style
- Passes ESLint checks
- Includes appropriate comments
- Handles error cases properly

---

## 📋 Issue & Bug Reports

Found a bug or have a feature request? Please [create an issue](https://github.com/akash-rautela/Campus-Chronicle/issues) with:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Akash Rautela**
- GitHub: [@akash-rautela](https://github.com/akash-rautela)

---

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Powered by [Vite](https://vitejs.dev/)
- Styling with [Bootstrap](https://getbootstrap.com/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Maps by [Google Maps API](https://developers.google.com/maps)

---

## 📞 Support

For support, email or open an issue on GitHub.

**Happy Coding! 🎉**
