# Task Manager - MERN Stack Application

A full-stack CRUD application built with MongoDB, Express.js, React.js, and Node.js for managing tasks.

## Project Structure

```
task-manager/
├── backend/          # Node.js/Express API server
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── server.js     # Main server file
│   ├── package.json  # Backend dependencies
│   └── .env          # Environment variables
└── frontend/         # React client application
    ├── src/          # React source files
    ├── package.json  # Frontend dependencies
    └── ...           # Vite configuration files
```

## Features

- ✅ Create new tasks with title and description
- ✅ View all tasks in a responsive card layout
- ✅ Mark tasks as completed/incomplete
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation
- ✅ Modern UI with Tailwind CSS
- ✅ Real-time updates

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd task-manager

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
```

For MongoDB Atlas, replace with your connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
```

### 3. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

## Development Scripts

### Backend
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Frontend
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.