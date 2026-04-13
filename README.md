
  https://superprofile.bio/ch/v/71807d21-ba28-415d-9a4a-d1427034e1e9
Containerized Fullstack App

This project demonstrates a basic fullstack application using multi-container architecture with:

Backend (Node.js API)
Database (MongoDB)
Database UI (Mongo Express)
Reverse Proxy (Nginx)

All services are managed using Docker Compose.

 Architecture
User (Browser)
      |
      v
   Nginx
      |
      v
   Backend (Node.js)
      |
      v
   MongoDB
      |
      v
 Mongo Express

 Tech Stack :

Docker
Docker Compose
Node.js
MongoDB
Nginx

Project Structure
backend/
  app.js
  package.json
  Dockerfile

nginx/
  nginx.conf

docker-compose.yml
README.md

How to Run

Clone the repository:

git clone <your-repo-url>
cd containerized-fullstack-app

Run the application:

docker-compose up --build

*Access the Application
App: http://localhost
Backend: http://localhost:5000
Mongo Express: http://localhost:8081