# Online Insurance Portal

This is a full-stack web application for an Online Insurance Portal.

## Project Structure

- **backend/**: Java Spring Boot application.
- **frontend/**: React (Create React App) application.
- **database/**: SQL scripts for database setup.

## Getting Started

### Prerequisites

- Java 17+
- Node.js & npm
- MySQL

### Backend Setup

1. Navigate to the `backend` directory.
2. Configure your database settings in `src/main/resources/application.properties`.
3. Run the application using Maven:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```

## Features

- User Authentication (Login/Register)
- Policy Management
- Claims Processing
- Admin Dashboard
