# CodeCraftHub

## Project Overview
CodeCraftHub is a personal learning goal tracker with a full-featured web dashboard. It allows users to manage their learning courses by tracking course details such as name, description, target completion date, and current status. This project includes both a REST API backend and an interactive web interface.

## Features
- Full CRUD operations for courses via REST API
- Interactive web dashboard for managing courses
- Each course includes:
  - ID (auto-generated)
  - Name (required)
  - Description (required)
  - Target completion date (required, format: YYYY-MM-DD)
  - Status (required, must be: "Not Started", "In Progress", or "Completed")
  - Created timestamp (auto-generated)
- Simple JSON file storage for course data
- Responsive design for mobile and desktop
- Real-time updates and error handling

## Installation Instructions
1. **Navigate to the project directory:**
   ```bash
   cd codecrafthub
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - API: http://localhost:5000/api/courses
   - Dashboard: http://localhost:5000/

## API Endpoints

### GET /api/courses
Fetch all courses.

**Response:**
```json
[
  {
    "id": "1234567890",
    "name": "Node.js Mastery",
    "description": "Complete guide to Node.js",
    "target_date": "2026-06-30",
    "status": "In Progress",
    "created_at": "2026-02-28T12:00:00.000Z"
  }
]
```

### POST /api/courses
Create a new course.

**Request Body:**
```json
{
  "name": "Node.js Mastery",
  "description": "Complete guide to Node.js",
  "target_date": "2026-06-30",
  "status": "Not Started"
}
```

**Response:** Returns the created course with generated `id` and `created_at`.

### PUT /api/courses/:id
Update an existing course.

**Request Body:** Any fields to update
```json
{
  "status": "Completed"
}
```

**Response:** Returns the updated course.

### DELETE /api/courses/:id
Delete a course.

**Response:**
```json
{
  "message": "Course deleted successfully"
}
```

## Using the Dashboard

1. Open http://localhost:5000/ in your browser
2. Fill in the form at the top to add a new course
3. View all your courses in cards below
4. Click "Edit" to modify a course in a modal
5. Click "Remove" to delete a course
6. All changes are saved automatically to `courses.json`

## Features

- **Responsive Design**: Works on mobile and desktop
- **Real-time Updates**: Changes reflect immediately
- **Error Handling**: User-friendly error messages
- **Status Tracking**: Three states: Not Started, In Progress, Completed
- **Date Management**: Track target completion dates
- **Visual Feedback**: Loading states and success/error messages
