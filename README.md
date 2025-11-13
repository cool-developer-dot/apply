# 🎓 Student Application Portal

A professional, Huawei-inspired student application portal built with Node.js, Express, and MongoDB.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-ISC-blue.svg)

## 🌟 Features

- **Modern UI** - Clean, professional design inspired by Huawei's corporate aesthetic
- **Full-Stack Application** - Node.js/Express backend with MongoDB database
- **File Upload** - Resume/CV upload support (PDF, DOC, DOCX)
- **Admin Dashboard** - View, download, and manage applications
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Form Validation** - Client and server-side validation
- **Real-time Notifications** - Success/error messages for user actions

## 🚀 Live Demo

**Website**: [Your Render URL]
**Admin Dashboard**: [Your Render URL]/view-data.html

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR-USERNAME/student-application-portal.git
cd student-application-portal
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```env
MONGODB_URI=mongodb://localhost:27017/student_applications
PORT=5000
NODE_ENV=development
```

4. **Start the server**
```bash
npm start
```

5. **Open your browser**
```
http://localhost:5000
```

## 📁 Project Structure

```
student-application-portal/
├── models/
│   └── Application.js       # MongoDB schema
├── uploads/                  # Resume uploads directory
├── index.html               # Main application page
├── view-data.html           # Admin dashboard
├── styles.css               # Main stylesheet
├── script.js                # Frontend JavaScript
├── server.js                # Express server
├── package.json             # Dependencies
├── .env                     # Environment variables
└── README.md                # Documentation
```

## 🔧 Configuration

### Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## 📊 API Endpoints

- `GET /` - Main application page
- `GET /view-data.html` - Admin dashboard
- `GET /api/health` - Health check
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get single application
- `POST /api/applications` - Submit new application
- `GET /api/resume/:filename` - Download resume
- `DELETE /api/applications/:id` - Delete application

## 🎨 Features in Detail

### Student Application Form
- Personal information (name, email, phone)
- Education details (university, major, graduation year)
- Program selection (Internship, Graduate, Research)
- Resume/CV upload
- Cover letter
- Terms acceptance

### Admin Dashboard
- View all applications in table format
- Search and filter applications
- View detailed application information
- Download resumes
- Delete applications
- Statistics dashboard

## 🌐 Deployment

See [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) for detailed deployment instructions.

### Quick Deploy to Render

1. Push code to GitHub
2. Connect to Render.com
3. Set environment variables
4. Deploy!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👤 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)

## 🙏 Acknowledgments

- Design inspired by Huawei's corporate website
- Built with modern web technologies
- MongoDB Atlas for cloud database

## 📞 Support

For support, email your-email@example.com or open an issue on GitHub.

---

Made with ❤️ for students worldwide
