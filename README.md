# CREOVA — Create. Express. Stand Out.

CREOVA is a creative digital profile-building platform that helps users design, customize, and share personalized professional profiles. It brings personal branding and profile creation together in one intuitive workspace.

## ✨ Features

- **User Authentication** — Secure registration, login, and account management.
- **Profile Creation Studio** — Create personalized profiles with professional and personal information.
- **Live Profile Preview** — Preview profile changes while creating your profile.
- **Profile Customization** — Personalize the appearance and presentation of your profile.
- **Dashboard** — Manage, edit, and organize your profiles.
- **Explore Profiles** — Discover publicly shared profiles.
- **Public Profile Pages** — Share your profile through a dedicated public page.
- **Profile Sharing** — Share profiles with others.
- **HTML Profile Export** — Generate standalone HTML versions of profiles.
- **Draft Management** — Save profiles and continue editing later.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Additional Tools**
- Git and GitHub
- npm

## 📁 Project Structure

```text
CREOVA/
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── pages/
│       └── routes/
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── tests/
│       └── utils/
│
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/Nehatabassumcodes/CREOVA.git
cd CREOVA
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the required environment variables:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax
RESET_TOKEN_EXPIRES_MIN=15
```

Never commit your actual `.env` file or expose private credentials.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🧪 Running Tests

To run the backend test suite:

```bash
cd server
npm test
```

## 🔐 Security

- Password hashing
- JWT-based authentication
- CSRF protection
- Input validation
- HTML escaping against XSS
- Protected environment variables

## 🎯 Project Goal

CREOVA aims to make personal branding more accessible by allowing individuals to build, customize, and share professional digital identities without needing to create a website from scratch.

## 👩‍💻 Author

**Neha Tabassum**

GitHub: [@Nehatabassumcodes](https://github.com/Nehatabassumcodes)

---

*CREOVA — Create. Express. Stand Out.*