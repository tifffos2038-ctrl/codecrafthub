const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

const coursesFilePath = path.join(__dirname, 'courses.json');

app.use(express.static(__dirname));

app.get('/api/courses', (req, res) => {
    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error reading courses data' });
        }
        res.json(JSON.parse(data));
    });
});

app.post('/api/courses', (req, res) => {
    const { name, description, target_date, status } = req.body;

    if (!name || !description || !target_date || !status) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error reading courses data' });
        }

        const courses = JSON.parse(data);
        const newCourse = {
            id: Date.now().toString(),
            name,
            description,
            target_date,
            status,
            created_at: new Date().toISOString()
        };

        courses.push(newCourse);

        fs.writeFile(coursesFilePath, JSON.stringify(courses, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error saving course data' });
            }
            res.status(201).json(newCourse);
        });
    });
});

app.put('/api/courses/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error reading courses data' });
        }

        const courses = JSON.parse(data);
        const courseIndex = courses.findIndex(c => c.id === id);

        if (courseIndex === -1) {
            return res.status(404).json({ error: 'Course not found' });
        }

        courses[courseIndex] = { ...courses[courseIndex], ...updates };

        fs.writeFile(coursesFilePath, JSON.stringify(courses, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error saving course data' });
            }
            res.json(courses[courseIndex]);
        });
    });
});

app.delete('/api/courses/:id', (req, res) => {
    const { id } = req.params;

    fs.readFile(coursesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Error reading courses data' });
        }

        const courses = JSON.parse(data);
        const filteredCourses = courses.filter(c => c.id !== id);

        if (courses.length === filteredCourses.length) {
            return res.status(404).json({ error: 'Course not found' });
        }

        fs.writeFile(coursesFilePath, JSON.stringify(filteredCourses, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error saving course data' });
            }
            res.json({ message: 'Course deleted successfully' });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});