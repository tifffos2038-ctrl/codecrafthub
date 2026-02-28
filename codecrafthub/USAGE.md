# CodeCraftHub Usage Guide

## Quick Start

1. Start the server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5000/
   ```

## Dashboard Features

### Adding a Course
1. Fill in all required fields in the "Add New Course" form:
   - **Course Name**: Name of your learning course
   - **Status**: Choose from "Not Started", "In Progress", or "Completed"
   - **Target Completion Date**: Pick your goal date
   - **Description**: Describe what you'll learn

2. Click "Add Course" button

3. Your course will appear in the courses list below

### Viewing Courses
- All courses are displayed as cards
- Each card shows:
  - Course name and status badge
  - Description
  - Target completion date
  - Created date
  - Edit and Remove buttons

### Editing a Course
1. Click the "Edit" button on any course card
2. A modal will open with the course details
3. Update any fields you want to change
4. Click "Update Course"
5. The modal closes and the course is updated

### Deleting a Course
1. Click the "Remove" button on any course card
2. Confirm the deletion in the popup
3. The course is permanently deleted

## Status Colors
- **Not Started**: Red badge
- **In Progress**: Yellow/Amber badge
- **Completed**: Green badge

## Error Handling
- All required fields must be filled
- Error messages appear at the top of the page
- Success messages confirm your actions
- Loading spinners show when fetching data

## Data Storage
- All courses are stored in `courses.json`
- Data persists between server restarts
- No database setup required

## Mobile Support
- Fully responsive design
- Works on phones, tablets, and desktops
- Touch-friendly buttons and forms
