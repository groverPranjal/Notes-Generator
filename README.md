# 🎓 ExamNotes AI

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/MongoDB-Database-brightgreen?style=for-the-badge&logo=mongodb" alt="MongoDB">
  <img src="https://img.shields.io/badge/Google%20Gemini-AI-orange?style=for-the-badge&logo=google" alt="Gemini AI">
  <img src="https://img.shields.io/badge/Stripe-Payment-purple?style=for-the-badge&logo=stripe" alt="Stripe">
</p>

> AI-Powered Exam-Oriented Notes Generator - Create smart, revision-ready study materials in seconds! 🚀

---

## ✨ Features

- **🤖 AI-Powered Notes** - Generate exam-focused notes using Google Gemini API
- **📊 Visual Diagrams** - Auto-generated flowcharts using Mermaid.js
- **📈 Interactive Charts** - Data visualization with Recharts
- **📄 PDF Download** - Export notes as clean, printable PDFs
- **🔐 Secure Authentication** - Google OAuth via Firebase
- **💳 Credit System** - Pay-as-you-go with Stripe payments
- **📚 History** - Access and manage all your generated notes

---

## 🏗️ Tech Stack

### Frontend
| Tech | Description |
|------|-------------|
| React 19 | UI Framework |
| Vite | Build Tool |
| Redux Toolkit | State Management |
| React Router | Navigation |
| Tailwind CSS 4 | Styling |
| Motion (Framer Motion) | Animations |
| Firebase Auth | Google OAuth |
| Mermaid | Diagram Rendering |
| Recharts | Chart Library |
| React Markdown | Markdown Rendering |

### Backend
| Tech | Description |
|------|-------------|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Stripe | Payments |
| PDFKit | PDF Generation |
| Google Gemini API | AI Generation |

---

## 📁 Project Structure

```
ExamNotesAI/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI Components
│   │   ├── pages/          # Route Pages
│   │   ├── redux/          # State Management
│   │   ├── services/       # API Calls
│   │   └── utils/          # Utilities
│   └── package.json
│
├── server/                 # Express Backend
│   ├── controllers/        # Request Handlers
│   ├── routes/            # API Routes
│   ├── models/            # MongoDB Schemas
│   ├── services/          # External APIs
│   ├── utils/             # Utilities
│   ├── middleware/        # Custom Middleware
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 1.ExamNotesAI
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

4. **Environment Setup**

   Create `server/.env`:
   ```env
   PORT=8000
   MONGODB_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_webhook_secret
   CLIENT_URL=http://localhost:5173
   ```

   Create `client/.env`:
   ```env
   VITE_FIREBASE_APIKEY=your_firebase_api_key
   ```

### Running the Application

1. **Start Backend**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on `http://localhost:8000`

2. **Start Frontend**
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:5173`

3. **Open Browser**
   Navigate to `http://localhost:5173`

---

## 📖 How It Works

### Authentication Flow
1. User clicks "Continue with Google"
2. Firebase handles Google OAuth
3. Backend creates/updates user in MongoDB
4. JWT token stored in HTTP-only cookie

### Note Generation Flow
1. User enters topic, class level, exam type
2. Selects options (revision mode, diagrams, charts)
3. Backend sends prompt to Google Gemini API
4. AI generates structured notes
5. Notes saved to MongoDB
6. 10 credits deducted from user account

### Credit Purchase Flow
1. User selects credit package
2. Stripe Checkout session created
3. User redirected to payment
4. Webhook confirms payment
5. Credits added to user account

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/google` | Google OAuth login |
| GET | `/api/auth/logout` | Sign out |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/currentuser` | Get current user |

### Notes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/notes/generate-notes` | Generate AI notes |

### PDF
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/pdf/generate-pdf` | Generate PDF download |

### Credits
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/credit/order` | Create Stripe order |
| POST | `/api/credits/webhook` | Stripe webhook |

---

## 💰 Credit System

| Plan | Price | Credits |
|------|-------|---------|
| Starter | ₹100 | 50 Credits |
| Popular | ₹200 | 120 Credits |
| Pro | ₹500 | 300 Credits |

- Free 50 credits on signup
- 10 credits per note generation

---

## 🔧 Key Files

### Frontend
- [`client/src/App.jsx`](client/src/App.jsx) - Main app component
- [`client/src/pages/Auth.jsx`](client/src/pages/Auth.jsx) - Authentication page
- [`client/src/pages/Notes.jsx`](client/src/pages/Notes.jsx) - Note generation
- [`client/src/utils/firebase.js`](client/src/utils/firebase.js) - Firebase config

### Backend
- [`server/index.js`](server/index.js) - Server entry point
- [`server/controllers/generate.controller.js`](server/controllers/generate.controller.js) - Note generation logic
- [`server/services/gemini.services.js`](server/services/gemini.services.js) - Gemini API integration
- [`server/models/user.model.js`](server/models/user.model.js) - User schema

---

## 🛡️ Security Features

- JWT authentication with HTTP-only cookies
- Firebase OAuth for secure login
- Stripe webhook signature verification
- CORS configuration
- Environment variable protection

---

## 📸 Screenshots

### Landing Page
Modern dark-themed UI with glassmorphism effects and smooth animations.

### Notes Generation
Clean interface to input topic details and generate AI-powered notes.

### Pricing Page
Three-tier credit packages with Stripe integration.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is for educational purposes.

---

## 👨‍💻 Developer

**Built with ❤️ using MERN Stack**

- React 19 + Vite
- Express.js + MongoDB
- Google Gemini AI
- Stripe Payments
- Firebase Auth

---

<p align="center">
  <sub>Made with ☕ and passion for better education</sub>
</p>
