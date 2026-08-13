# Vehicle Service Tracker

Simple CRUD full-stack project for the Git & Docker workshop.

## Features
- Add vehicle
- Edit vehicle
- Record service
- View service history
- Delete vehicle
- Search vehicle

## Technologies
Frontend: React + Vite + Nginx
Backend: Node.js + Express
Database: PostgreSQL
Containerization: Docker + Docker Compose

## Run
```bash
docker compose up --build
```

Open http://localhost:3000

Backend: http://localhost:5000/api/health

## Stop
```bash
docker compose down
```

The PostgreSQL data is stored in the `db_data` Docker volume.
