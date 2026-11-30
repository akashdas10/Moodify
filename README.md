# 🎧 MOODIFY — Music That Matches Your Mood

<p align="center">
  <strong>Discover music that feels like you.</strong>
  <br />
  A mood-based music streaming experience built with the MERN stack.
</p>

<p align="center">
  <a href="https://moodify-plum-seven.vercel.app">🌐 Live Demo</a> •
  <a href="https://github.com/akashdas10/Moodify">📂 Repository</a>
</p>

---

## ✨ About MOODIFY

**MOODIFY** is a mood-based music application designed to make music discovery more personal.

Instead of endlessly searching for songs, MOODIFY aims to connect music with how you feel. It combines a modern user interface with a full-stack architecture to deliver a personalized music experience.

Whether you're feeling happy, relaxed, energetic, or low, MOODIFY brings music closer to your mood.

> Your mood. Your music. Your vibe.

## 🚀 Live Application

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Visit MOODIFY](https://moodify-plum-seven.vercel.app) |
| Backend | Render | [Backend API](https://moodify-backend-sedf.onrender.com) |
| Source Code | GitHub | [View Repository](https://github.com/akashdas10/Moodify) |

## 🛠️ Tech Stack

MOODIFY is developed using the MERN ecosystem and supporting technologies.

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend build tool |
| Tailwind CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB | Database |
| Redis | Caching and token blacklisting |
| JWT | Authentication |
| bcrypt.js | Password hashing |
| ImageKit | Media storage and delivery |
| Axios | API communication |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 🌟 Features

- 🎵 **Mood-Based Music Discovery** — Explore music based on your mood.
- 🔐 **User Authentication** — User registration and login using JWT.
- 🔒 **Secure Password Handling** — Password hashing with bcrypt.
- 🍪 **Cookie-Based Authentication** — HTTP-only authentication cookies.
- ⚡ **Redis Integration** — Token blacklisting during logout.
- 🎧 **Music Playback** — Listen to available tracks.
- ☁️ **Cloud-Based Media** — ImageKit integration for media delivery.
- 📱 **Modern Interface** — A clean and engaging music experience.
- 🌐 **Full-Stack Deployment** — Independently deployed frontend and backend.

## 🏗️ Project Architecture

MOODIFY follows a client-server architecture.

```text
                 MOODIFY
                    |
          +---------+---------+
          |                   |
       Frontend             Backend
       (React)              (Express)
          |                   |
        Vercel              Render
                              |
                    +---------+---------+
                    |         |         |
                 MongoDB    Redis    ImageKit
                 Database   Cache    Media
```

## 📁 Project Structure

```text
Moodify/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   ├── components/
│   │   └── ...
│   │
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Getting Started

Want to run MOODIFY locally? Follow these steps.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [MongoDB](https://www.mongodb.com/)
- A Redis instance
- An ImageKit account

### 1. Clone the Repository

```bash
git clone https://github.com/akashdas10/Moodify.git

cd Moodify
```

### 2. Backend Setup

```bash
cd Backend

npm install
```

Create a `.env` file inside the `Backend` directory.

Add the following environment variables:

```env
PORT=3000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

REDIS_HOST=your_redis_host
REDIS_PORT=your_redis_port
REDIS_PASSWORD=your_redis_password

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

FRONTEND_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Create a `.env` file inside the `Frontend` directory.

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `REDIS_HOST` | Redis server hostname |
| `REDIS_PORT` | Redis server port |
| `REDIS_PASSWORD` | Redis authentication password |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key |
| `FRONTEND_URL` | Frontend origin allowed by CORS |
| `VITE_API_URL` | Backend API base URL used by Vite |

**Important:** Never commit your actual `.env` files or expose private credentials in your repository.

## 🔌 API Overview

The backend exposes REST API endpoints for authentication and music-related operations.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/auth/me` | Retrieve authenticated user |
| POST | `/api/auth/logout` | Log out the current user |

### Songs

Song-related endpoints are organized under:

```text
/api/songs
```

Authentication endpoints use cookie-based JWT authentication.

## ☁️ Deployment

MOODIFY is deployed using separate hosting platforms for the frontend and backend.

**Frontend — Vercel**
- Connected to the GitHub repository.
- Root directory: `Frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Production API URL configured through `VITE_API_URL`.

**Backend — Render**
- Connected to the GitHub repository.
- Root directory: `Backend`
- Build command: `npm install`
- Start command: `npm start`
- Production credentials configured through environment variables.

MongoDB and Redis are connected as external services.

## 🔮 Future Improvements

Some ideas for future development:

- [ ] Dedicated logout interface
- [ ] Enhanced mood detection and recommendations
- [ ] Personalized playlists
- [ ] Search and filtering improvements
- [ ] Listening history
- [ ] User profile customization
- [ ] Enhanced mobile responsiveness
- [ ] Improved music discovery experience

## 👨‍💻 Developer

**Akash Das**

B.Tech — Electronics & Communication Engineering

Interested in full-stack development, modern web technologies, and building practical projects.

- GitHub: [@akashdas10](https://github.com/akashdas10)

## 🤝 Contributing

Suggestions, feedback, and contributions are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Open a Pull Request.

## 📄 License

This project is currently available for personal and educational purposes. A formal open-source license can be added when one is selected.

---

<p align="center">
  <strong>Built with ❤️ by Akash Das</strong>
  <br />
  <sub>MOODIFY — Let your mood choose the music.</sub>
</p>
