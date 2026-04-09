# Backend Application

This is a Node.js backend application using Docker Compose with MySQL and MongoDB databases. It implements layered architecture and provides CRUD operations for Users (MySQL) and Posts (MongoDB).

## Setup

1. Install dependencies:
   npm install

2. Start databases with Docker Compose:
   docker-compose up -d

3. Run the application:
   npm run dev

## Architecture

- Controllers: Handle HTTP requests
- Services: Business logic
- Models: Data models and database interactions
- Routes: API endpoints