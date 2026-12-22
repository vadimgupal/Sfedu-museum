# SFEDU Museum

## Requirements

Make sure the following software is installed:
- JDK 25
- Node.js
- npm
- Docker
- Docker Compose

## Project Structure

```text
sfedu-museum/
├── backend/
├── frontend/
├── migrations/
├── compose.yaml
└── README.md
```

## Running the Project

### 1. Start PostgreSQL and Liquibase

From the project root:
```bash
docker compose up
```

This starts:
- PostgreSQL
- Liquibase

PostgreSQL is available on:
```text
localhost:5435
```

Liquibase applies migrations from:
```text
migrations/
```

### 2. Start the Backend

Open the backend directory:
```bash
cd backend
```

On Windows:
```bash
mvnw.cmd spring-boot:run
```

On Linux/macOS:
```bash
./mvnw spring-boot:run
```

The backend runs on:
```text
http://localhost:8080
```

### 3. Start the Frontend

Open the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

After all components are running, open:

```text
http://localhost:5173
```
