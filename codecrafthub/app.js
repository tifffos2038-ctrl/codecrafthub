const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// Define the path to the courses JSON file
const coursesFilePath = path.join(__dirname, 'courses.json');

// Sample route to get all courses
app.get('/api/courses', (req, res) => {
    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading courses data');
        }
        res.json(JSON.parse(data));
    });
});

// Sample route to add a new course
app.post('/api/courses', (req, res) => {
    const newCourse = req.body; // Assuming the course data is sent in the request body

    // Read existing courses
    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading courses data');
        }
        
        const courses = JSON.parse(data);
        
        // Add a new course to the array
        courses.push(newCourse);

        // Write the updated courses back to the JSON file
        fs.writeFile(coursesFilePath, JSON.stringify(courses, null, 2), (err) => {
            if (err) {
                return res.status(500).send('Error saving course data');
            }
            res.status(201).send(newCourse); // Respond with the newly created course
        });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});