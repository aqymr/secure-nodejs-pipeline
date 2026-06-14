# Secure Node.js Pipeline

Final DevOps project: a secure Node.js To-Do application with Docker, Nginx Reverse Proxy, GitHub Actions CI, and secret protection.

## Project Structure

```txt
secure-nodejs-pipeline/
├── .github/workflows/ci-pipeline.yml
├── nginx/default.conf
├── app/
│   ├── Dockerfile
│   ├── server.js
│   ├── package.json
│   └── public/
│       ├── index.html
│       ├── about.html
│       ├── style.css
│       └── script.js
├── .env.example
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Run Locally without Docker

```bash
cd app
npm install
npm start
```

Open:

```txt
http://localhost:3000
```

## Run with Docker Compose

First create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Run:

```bash
docker compose up --build
```

Open:

```txt
http://localhost:8080
```

## Git Branching Policy

Direct push to `main` is not allowed. Work must be done in feature branches:

```bash
git checkout -b feature/nodejs-app
```

Then push and create a Pull Request:

```bash
git add .
git commit -m "Add Node.js app"
git push origin feature/nodejs-app
```

## Secret Protection

The `.env` file is ignored by Git and must not be uploaded to GitHub.
Only `.env.example` is committed.

## CI Pipeline

GitHub Actions runs on push and pull request to `main`:

- Checkout code
- Setup Node.js
- Install dependencies
- Check server syntax
- Build Docker image

## Security Update 
