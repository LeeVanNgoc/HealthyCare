# HealthyCare

A full-stack web-based clinic management system designed to support healthcare administration, patient services, doctor management, medical specialties, and appointment scheduling.

## Overview

HealthyCare is a clinic management application developed with a separate frontend and backend architecture. The system helps manage common clinic operations while providing a web interface for users to interact with healthcare services.

The project was developed as a full-stack web application, covering frontend development, backend APIs, database design, and system integration.

## Features

### Administration

* Manage doctors.
* Manage medical specialties.
* Manage patients.
* Manage appointments.
* Maintain healthcare-related records.

### Patient Services

* View available doctors.
* Browse medical specialties.
* Book appointments.
* Manage appointment information.

### System

* RESTful API architecture.
* Frontend and backend separation.
* Relational database design.
* Application state management.
* Version control with Git.

## Technology Stack

| Layer            | Technologies                    |
| ---------------- | ------------------------------- |
| Frontend         | React.js, JavaScript, HTML, CSS |
| State Management | Redux                           |
| HTTP Client      | Axios                           |
| Backend          | Node.js                         |
| API              | RESTful APIs                    |
| Database         | SQL                             |
| Version Control  | Git, GitHub                     |

## Project Structure

```text
HealthyCare/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── containers/
│   │   ├── redux/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── configs/
│   ├── migrations/
│   ├── models/
│   ├── seeders/
│   ├── server/
│   │   ├── api/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## Architecture

```text
React.js Frontend
        │
        │ Axios (HTTP Requests)
        ▼
Node.js Backend
        │
        │ RESTful APIs
        ▼
SQL Database
```

The frontend communicates with the backend through RESTful APIs. The backend handles business logic and database operations, while the SQL database stores application data.

## Installation

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* A SQL database (such as MySQL or PostgreSQL, depending on your local configuration)

### Clone the Repository

```bash
git clone https://github.com/LeeVanNgoc/HealthyCare.git
cd HealthyCare
```

### Backend

```bash
cd backend
npm install
npm start
```

Configure the database connection in the backend configuration file before starting the server.

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The frontend application will communicate with the backend API.

## Responsibilities

This project was developed as a Full-stack Developer with responsibilities including:

* Developing frontend components using React.js.
* Developing backend services and RESTful APIs using Node.js.
* Designing relational database schemas.
* Creating database migrations and seed data.
* Developing doctor, specialty, patient, and appointment management features.
* Integrating frontend interfaces with backend APIs using Axios.
* Managing application state with Redux.
* Managing source code and version control using Git and GitHub.

## Future Improvements

* Add authentication and role-based access control enhancements.
* Improve responsive design for mobile devices.
* Add automated testing.
* Deploy the application using Docker and cloud infrastructure.
* Improve API documentation with Swagger/OpenAPI.

## Author

**Lê Văn Ngọc**

* GitHub: https://github.com/LeeVanNgoc
* Repository: https://github.com/LeeVanNgoc/HealthyCare

## License

This project was developed for educational and portfolio purposes.
