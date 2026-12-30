# 🎓 LearnHub – Online Learning Platform

**LearnHub** is a centralized online learning platform designed to enhance the learning experience by bringing educational resources and interactive learning tools together in one place.

The platform provides students with access to structured courses, video lessons, learning materials, interactive quizzes, and student engagement features through a user-friendly and responsive interface.

## ✨ Features

- **Course Management:** Browse and explore available educational courses.
- **Video Learning:** Watch course lessons through an integrated video player.
- **Learning Materials:** Access additional educational resources and course materials.
- **Interactive Quizzes:** Test and evaluate knowledge through interactive quizzes.
- **Student Engagement:** Explore leaderboards and track learning activities.
- **Authentication Interfaces:** Dedicated login, registration, and password recovery pages.
- **Instructor Section:** Dedicated interfaces for instructors.
- **Responsive Design:** Optimized layouts for different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React.js | Building reusable UI components |
| TypeScript | Type safety and maintainable code |
| Tailwind CSS | Responsive styling |
| HTML5 & CSS3 | Web structure and styling |
| Docker | Containerization and deployment |
| Node.js | JavaScript runtime |

## 🐳 Docker Support

LearnHub is containerized using Docker to provide a consistent and portable production environment.

The project uses a **Multi-Stage Docker Build** to optimize the production image by separating dependency installation, application building, and runtime execution.

### Docker Architecture

The Dockerfile consists of three stages:

| Stage | Responsibility |
|---|---|
| Dependencies | Install project dependencies using `npm ci`. |
| Builder | Build the Next.js application using `npm run build`. |
| Runner | Run the optimized production application using Next.js Standalone Output. |

### Docker Features

- Multi-stage builds for optimized production images.
- Next.js Standalone Output to include only required runtime dependencies.
- Non-root user execution for improved container security.
- `.dockerignore` to exclude unnecessary files from the build context.
- Production-ready Node.js runtime.

### Running with Docker

**Prerequisites:**
- Docker Desktop installed and running.

**1. Build the Docker Image**

```bash
docker build -t learnhub .
```

**2. Run the Container**

```bash
docker run -d -p 3000:3000 --name learnhub-container learnhub
```

**3. Access the Application**

Open your browser and navigate to:

```text
http://localhost:3000
```

**4. View Container Logs**

```bash
docker logs learnhub-container
```

**5. Stop the Container**

```bash
docker stop learnhub-container
```

**6. Remove the Container**

```bash
docker rm learnhub-container
```

### Docker Configuration

The project uses the following Docker-related files:

```text
my-app/
├── Dockerfile
├── .dockerignore
├── next.config.ts
└── package.json
```

Next.js is configured with:

```typescript
const nextConfig = {
  output: "standalone",
};
```

This generates an optimized standalone production build that can run independently using Node.js.

## ⚡ Performance Optimization

Performance was an important consideration during development.

- Implemented dynamic imports to reduce unnecessary initial JavaScript loading.
- Optimized video loading to improve page rendering performance.
- Investigated oversized assets and unnecessary resource loading.
- Improved page-loading experience through Lighthouse performance analysis.

## 📂 Project Structure

```text
my-app/
├── app/
│   ├── (client)/
│   ├── about/
│   ├── become-instructor/
│   ├── contact/
│   ├── instructor/
│   ├── login/
│   ├── register/
│   └── page.tsx
├── component/
├── data/
├── public/
├── types/
├── Dockerfile
├── .dockerignore
├── next.config.ts
├── package.json
└── README.md
```

## 🚀 Getting Started Without Docker

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd my-app
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open your browser**

```text
http://localhost:3000
```

**live Demo:

```text
[Live Demo](https://learn-hub-mauve-pi.vercel.app/)
```
## 🎯 Project Goals

- Build a centralized digital learning experience.
- Develop reusable and maintainable React components.
- Apply modern Next.js development practices.
- Improve frontend performance and user experience.
- Practice Docker containerization and production deployment.
- Apply software engineering best practices.

## 👨‍💻 Author

**Amr Zahra**

Computer Science Graduate | Full Stack Developer

- GitHub: [AmrZahra31](https://github.com/AmrZahra31)
- LinkedIn: [Amr Zahra](https://www.linkedin.com/in/amr-zahra/)

---

⭐ If you find this project interesting, consider giving it a star!
