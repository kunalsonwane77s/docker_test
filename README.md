# MERN Stack Application

This repository contains a full-stack MERN (MongoDB, Express, React, Node.js) application configured for both development and production using Docker.

## Project Structure

- `frontend/`: React application.
- `backend/`: Node.js Express API.
- `docker-compose.yml`: Local development configuration with hot-reloading.
- `docker-compose.prod.yml`: Production configuration using Nginx.

## Local Development

To run the application in a local development environment:

```bash
docker-compose up --build
```
- Frontend will be available at http://localhost:3000
- Backend will be available at http://localhost:5000
- MongoDB is available at port 27017

## Production Deployment

To test or deploy the production build of the application:

```bash
docker-compose -f docker-compose.prod.yml up --build -d
```
- Frontend will be served via Nginx at http://localhost (port 80).
- Backend will be available at http://localhost:5000.

## Pushing to GitHub

If you haven't already pushed this to GitHub, you can do so with the following commands:

1. Go to github.com and create a new repository.
2. Run the following commands in your terminal:
```bash
git init
git add .
git commit -m "Initial commit with production Docker setup"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
