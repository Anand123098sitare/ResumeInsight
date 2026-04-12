# HireSense 🎯

> **AI-Powered Resume Analyzer** — Match your resume against any job description instantly.  
> Built with **Spring Boot 3**, **React 19**, **MySQL 8**, and **JWT authentication**.

---

## ✨ Features

- 📄 **PDF & DOCX** resume parsing  
- 🔍 **Keyword matching** against job descriptions  
- 📊 **Animated score ring** (0–100) with grade label  
- 🕓 **History page** — all past analyses saved per user  
- 🔐 **JWT-based auth** (register / login / logout)  
- 🎨 **Premium dark-mode UI** with drag-and-drop upload  
- 🐳 **Docker Compose** — one command to run everything  

---

## 🗂 Project Structure

```
HireSense/
├── backend/backend/        # Spring Boot API (Java 17, Maven)
│   ├── src/main/java/com/hiresense/
│   │   ├── controller/     # REST endpoints (Auth, Analyze, Reports)
│   │   ├── model/          # JPA entities (User, Resume, AnalysisResult)
│   │   ├── dto/            # Request / Response DTOs
│   │   ├── repository/     # Spring Data JPA repositories
│   │   ├── security/       # JWT filter + Spring Security config
│   │   └── service/        # Business logic (JWT, Scoring, Resume parsing)
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/               # React 19 app
│   ├── src/
│   │   ├── components/     # Navbar, ScoreRing, ResumeUpload, AnalysisReport
│   │   ├── pages/          # DashboardPage, HistoryPage
│   │   └── services/api.js # Axios API client
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yml      # Orchestrates DB + Backend + Frontend
├── .env.example            # Environment variable template
└── README.md
```

---

## 🚀 Quick Start — Local Development

### Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.9+ (or use `./mvnw`) |
| Node.js | 20+ |
| MySQL | 8.0+ |

### 1. Database

```sql
CREATE DATABASE hiresense_db;
```

### 2. Backend

```bash
cd backend/backend

# Copy and edit config (or set environment variables)
# Edit src/main/resources/application.properties — set DB_PASSWORD

./mvnw spring-boot:run
# API is now live at http://localhost:8080
```

### 3. Frontend

```bash
cd frontend

npm install
npm start
# App is now live at http://localhost:3000
```

---

## 🐳 Docker Deployment (Recommended)

### 1. Create your `.env` file

```bash
cp .env.example .env
# Edit .env with your actual values
```

Minimum required:

```env
DB_PASSWORD=your_secure_password
JWT_SECRET=your_64_char_hex_secret
CORS_ORIGINS=http://localhost
REACT_APP_API_URL=http://localhost:8080/api
```

### 2. Build & run all services

```bash
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost |
| Backend API | http://localhost:8080 |
| MySQL | localhost:3306 |

### 3. Stop

```bash
docker-compose down          # stop containers
docker-compose down -v       # stop + delete database volume
```

---

## 📡 API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | ❌ | Register new user |
| `POST` | `/api/auth/login` | ❌ | Login, returns JWT |

**Register body:**
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret" }
```

**Login response:**
```json
{ "token": "eyJ...", "name": "Jane Doe", "email": "jane@example.com" }
```

---

### Analyze

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/analyze` | ✅ Bearer | Upload resume + JD, get score |

**Form-data fields:** `resume` (file), `jobTitle` (string), `jobDescription` (string)

**Response:**
```json
{
  "score": 74,
  "grade": "Good Match",
  "jobTitle": "Java Backend Developer",
  "matchedKeywords": ["spring", "microservices", "docker"],
  "missingKeywords": ["kubernetes", "kafka"],
  "suggestions": "Good match! A few additions will strengthen..."
}
```

---

### Reports

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/reports` | ✅ Bearer | All analyses for current user |
| `GET` | `/api/reports/{id}` | ✅ Bearer | Single analysis by ID |

---

## ⚙️ Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_URL` | `jdbc:mysql://localhost:3306/hiresense_db?...` | Full JDBC URL |
| `DB_USERNAME` | `root` | MySQL username |
| `DB_PASSWORD` | *(required)* | MySQL password |
| `JWT_SECRET` | *(built-in dev key)* | 64-char hex secret |
| `JWT_EXPIRATION` | `86400000` | Token TTL in ms (24h) |
| `CORS_ORIGINS` | `http://localhost:3000` | Comma-separated allowed origins |
| `REACT_APP_API_URL` | `http://localhost:8080/api` | Backend URL for frontend |
| `SPRING_PROFILE` | `default` | Use `prod` for production |

---

## 🔒 Security Notes

- Never commit `.env` to version control — it's in `.gitignore`
- In production, use a **strong JWT_SECRET** (≥ 32 random bytes)  
- Set `spring.jpa.hibernate.ddl-auto=validate` in production (done in `application-prod.properties`)
- Enable HTTPS via a reverse proxy (nginx / Caddy) in front of this stack

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Spring Security, Spring Data JPA |
| Auth | JWT (jjwt 0.12.5), BCrypt |
| File Parsing | Apache PDFBox 3, Apache POI 5 |
| Database | MySQL 8 |
| Frontend | React 19, React Router 6, Axios |
| Styling | Vanilla CSS, Inter font |
| DevOps | Docker, Docker Compose, Nginx |

---

## 📄 License

MIT © 2024 HireSense
