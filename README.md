# 🏎️ Neon Drive – Dockerized Car Racing Game

A browser-based 2D car racing game built using **HTML, CSS, and JavaScript**, and containerized using **Docker and Nginx**.

This project is part of my **Day 36 DevOps Challenge: Dockerize a Full Application**, where the objective is to containerize a complete application and make it easy to build, deploy, and run consistently across environments.

## 🎮 Game Preview

![Neon Drive Gameplay](<img width="1056" height="922" alt="image" src="https://github.com/user-attachments/assets/5ec2924a-5140-4b09-bf73-14463946ff10" />
)


## ✨ Features

- Browser-based 2D car racing game.
- Interactive gameplay using JavaScript.
- Responsive user interface.
- Neon-inspired visual design.
- Nginx web server for serving static files.
- Dockerized application for consistent deployment.
- Docker Compose support for simplified container management.
- Non-root user configuration for improved container security.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Game structure |
| CSS3 | Styling and visual design |
| JavaScript | Game logic and interactions |
| Nginx | Web server |
| Docker | Application containerization |
| Docker Compose | Container management |

## 📁 Project Structure

```text
dockerized-car-racing-game/
│
├── src/
│   ├── index.html
│   ├── style.css
│   └── game.js
│
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Docker
- Docker Compose

### 1. Clone the Repository

```bash
git clone https://github.com/usmanafzal26/dockerized-car-racing-game.git
```

```bash
cd dockerized-car-racing-game
```

### 2. Build and Run the Application

Using Docker Compose:

```bash
docker compose up -d --build
```

### 3. Access the Game

Open your browser and visit:

```text
http://localhost:8081
```

*Note: This assumes your Docker Compose port mapping is `8081:80`.*

### 4. Check Running Containers

```bash
docker ps
```

### 5. View Container Logs

```bash
docker compose logs -f
```

### 6. Stop the Application

```bash
docker compose down
```

## 🐳 Docker Implementation

The application is served through Nginx inside a Docker container.

Key implementation details:

- Used the lightweight `nginx:alpine` base image.
- Copied application source files into the Nginx web root.
- Configured writable directories for Nginx runtime operations.
- Configured a non-root user to follow the principle of least privilege.
- Exposed the application through Docker port mapping.
- Used Docker Compose to simplify application deployment.

## 👨‍💻 Author

**Usman Afzal**


---

⭐ If you find this project interesting, feel free to star the repository!
