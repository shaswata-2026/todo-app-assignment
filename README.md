# Task Management Application

A full-stack Task Management Application built using **React.js, Node.js, and Express.js**. It allows users to create, view, update, delete, search, filter, and sort tasks through a responsive dashboard.

## Features

- Create, update, and delete tasks
- Manage task status: Todo, In Progress, and Done
- Set task priority: Low, Medium, and High
- Search tasks by title
- Filter tasks by status
- Sort tasks
- Dashboard with task statistics
- Responsive user interface
- REST API integration
- Loading and error handling

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Lucide React
- Fetch API

### Backend
- Node.js
- Express.js
- REST API
- CORS
- dotenv

### Data Storage
- In-memory storage (data resets when the backend server restarts)

## Project Structure

```text
task-manager/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run the application locally.

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd task-manager
```

Replace `YOUR_REPOSITORY_URL` with your GitHub repository URL.

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Task Object

```json
{
  "id": "unique-id",
  "title": "Complete project",
  "status": "todo",
  "priority": "high",
  "createdAt": "2026-12-07T10:00:00.000Z"
}
```

**Status values:**
- `todo`
- `in-progress`
- `done`

**Priority values:**
- `low`
- `medium`
- `high`

## Application Architecture

The application follows a simple frontend-backend architecture:

1. The React frontend provides the user interface.
2. The frontend communicates with the backend using HTTP requests.
3. Express.js handles API routes and forwards requests to controllers.
4. Controllers perform task operations using the task model.
5. The backend sends JSON responses to the frontend.
6. React updates the interface based on the API responses.

## Future Improvements

- MongoDB integration for persistent data storage
- User authentication and authorization
- Task due dates and reminders
- Pagination
- Unit and integration testing

## Author

**Shaswata Panda**

- GitHub: https://github.com/shaswata-2026

---

Built as a full-stack development project to demonstrate React.js, Node.js, Express.js, REST API development, and frontend-backend integration.
