<div align="center">

# 🎓 Alumni Connect

**A full-stack platform that connects students, alumni and administrators in one place.**

Jobs • Events • News • Mentorship • User management

<img src="https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java 17"/>
<img src="https://img.shields.io/badge/Spring_Boot-3.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot 3.5"/>
<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/>
<img src="https://img.shields.io/badge/Firebase-Auth_%2B_RTDB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>

</div>

---

## 📖 About

Alumni Connect is a web app for a college community. Students and alumni register with role-specific profiles, and admins manage the community through a dedicated dashboard: users, job postings, events and news.

The project has two parts:

- **`backend/`**: a Spring Boot REST API that uses Firebase Authentication and the Firebase Realtime Database, and issues JWTs.
- **`frontend/`**: a React single-page app styled with Tailwind CSS.

## ✨ Features

**Students**
- Sign up with PRN, degree, branch and year
- Log in with email or PRN
- Dashboard with recent opportunities, upcoming events, notifications and quick actions

**Alumni**
- Sign up with company, designation and passout year
- Dashboard with mentorship requests, job postings, upcoming events, notifications and a profile summary

**Admins**
- Separate admin login and dashboard
- Platform statistics at a glance
- Full CRUD for **users**, **jobs**, **events** and **news**

**Platform**
- Role-based sign-up and login (`student` / `alumni`)
- Password confirmation and server-side validation
- JWT tokens with a 24-hour expiry
- Animated UI built with Framer Motion

## 🧰 Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, React Router 7, Tailwind CSS, Axios, Framer Motion, React Icons |
| Backend | Java 17, Spring Boot 3.5, Spring Web, Bean Validation |
| Auth & data | Firebase Admin SDK, Firebase Authentication, Firebase Realtime Database |
| Tokens | JJWT 0.11.5 |
| Build tools | Maven Wrapper, npm (Create React App) |

## 🗂️ Project Structure

```
Alumini-connect/
├── backend/                         # Spring Boot API (port 8080)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/alumniconnect/backend/
│       │   ├── controller/          # AuthController, AdminController
│       │   ├── service/             # Auth, Admin and Firebase services
│       │   ├── model/               # User, Admin, Job, Event, News
│       │   ├── dto/                 # Login requests and auth responses
│       │   ├── config/              # Firebase, CORS, admin bootstrap
│       │   └── util/                # JwtUtil
│       └── resources/
│           └── application.properties
├── frontend/                        # React app (port 3000)
│   └── src/
│       ├── App.js                   # Routes
│       ├── firebase.js              # Firebase web config
│       └── components/
│           ├── LoginPage.js / SignupPage.js
│           ├── StudentDashboard.js / AlumniDashboard.js
│           └── AdminLoginPage.js / AdminDashboard.js
└── *.md                             # Extra setup and admin guides
```

## 🚀 Getting Started

### Prerequisites

- **Java 17** or newer
- **Node.js 18** or newer, with npm
- A **Firebase project** with **Email/Password** sign-in and a **Realtime Database** enabled

### 1. Clone the repository

```bash
git clone https://github.com/swaroopwayadande/Alumini-connect.git
cd Alumini-connect
```

### 2. Set up Firebase

1. In the [Firebase console](https://console.firebase.google.com/), create a project.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Realtime Database**.
4. Go to **Project settings → Service accounts → Generate new private key**.
5. Save the file as `backend/src/main/resources/serviceAccountKey.json`.
6. Update the database URL in `backend/.../config/FirebaseConfig.java` and the web config in `frontend/src/firebase.js` to match your project.

> ⚠️ **Never commit `serviceAccountKey.json`.** Add it to `.gitignore` before your first commit.

### 3. Run the backend

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

The API starts on **http://localhost:8080**. Check it with:

```bash
curl http://localhost:8080/api/auth/test
# Backend is running!
```

### 4. Run the frontend

```bash
cd frontend
npm install
npm install firebase          # imported in src/firebase.js
npm start
```

The app opens on **http://localhost:3000**.

## 🔌 API Reference

Base URL: `http://localhost:8080`

### Auth: `/api/auth`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/signup` | Register a student or alumni account |
| `POST` | `/login` | Log in with email or PRN, password and role |
| `GET` | `/test` | Health check |
| `GET` | `/test-firebase` | Verify the Firebase Authentication connection |

### Admin: `/api/admin`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/login` | Admin login |
| `GET` | `/dashboard/stats` | Dashboard statistics |
| `GET` `POST` | `/jobs` | List or create jobs |
| `GET` `PUT` `DELETE` | `/jobs/{jobId}` | Read, update or delete a job |
| `GET` `POST` | `/events` | List or create events |
| `GET` `PUT` `DELETE` | `/events/{eventId}` | Read, update or delete an event |
| `GET` `POST` | `/news` | List or create news |
| `GET` `PUT` `DELETE` | `/news/{newsId}` | Read, update or delete a news item |
| `GET` | `/users` | List all users |
| `PUT` `DELETE` | `/users/{uid}` | Update or delete a user |

## 🗃️ Data Model

Data lives in the Firebase Realtime Database under these top-level nodes:

| Node | Key fields |
| --- | --- |
| `users` | `uid`, `fullName`, `email`, `phone`, `prn`, `degree`, `branch`, `role`, `status` plus `year` (students) or `companyName`, `designation`, `passoutYear` (alumni) |
| `admins` | `uid`, `username`, `email`, `fullName`, `role`, `status`, `createdAt`, `lastLoginAt` |
| `jobs` | `title`, `company`, `location`, `type`, `salary`, `description`, `requirements`, `deadline`, `applicationLink`, `isActive` |
| `events` | `title`, `description`, `date`, `time`, `location`, `organizer`, `maxAttendees`, `isActive` |
| `news` | `title`, `content`, `category`, `author`, `publishDate`, `isPublished` |

## 📚 More Documentation

Extra guides live in the repository root:

- [`BACKEND_STARTUP_GUIDE.md`](BACKEND_STARTUP_GUIDE.md): starting and troubleshooting the backend
- [`FIREBASE_SETUP_GUIDE.md`](FIREBASE_SETUP_GUIDE.md): Firebase Authentication setup and common errors
- [`FIREBASE_ADMIN_INTEGRATION.md`](FIREBASE_ADMIN_INTEGRATION.md): how the admin dashboard talks to Firebase
- [`ADMIN_DASHBOARD_GUIDE.md`](ADMIN_DASHBOARD_GUIDE.md): the admin dashboard features
- [`ADMIN_LOGIN_GUIDE.md`](ADMIN_LOGIN_GUIDE.md): admin login flow

## 🛣️ Roadmap

- [ ] Hash passwords and rely on Firebase Authentication for credential checks
- [ ] Load the JWT secret and Firebase credentials from environment variables
- [ ] Enforce JWT-based authorization on all `/api/admin/**` routes (Spring Security)
- [ ] Move API base URLs into environment config (`REACT_APP_API_URL`)
- [ ] Alumni directory with search and filters
- [ ] Mentorship request workflow between students and alumni
- [ ] Event registration and job applications
- [ ] Unit and integration tests
- [ ] Docker Compose setup and deployment guide

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## 👤 Author

**Swaroop Wayadande**
[GitHub](https://github.com/swaroopwayadande) • [Portfolio](https://swaroopwayadande.vercel.app)

---

<div align="center">

⭐ If you found this project useful, consider giving it a star.

</div>
