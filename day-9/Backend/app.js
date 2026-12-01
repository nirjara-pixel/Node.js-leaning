const express = require('express');
const noteModel = require('./src/config/Models/note.model');
const cors = require('cors');

// Enable CORS for all routes
const app = express();
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.get('/test-cors', (req, res) => {
    res.json({
        message: 'CORS is working!'
    });
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get('/', (req, res) => {
    res.send('Backend Server is Running Successfully!');
});

// Get All Notes API
app.get('/api/notes', async (req, res) => {
    try {
        const notes = await noteModel.find();

        res.status(200).json({
            message: 'Notes retrieved successfully',
            notes
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    console.log(id);
    res.status(200).json({ message: `Note with ID ${id} deleted successfully` });      
     
    res.send('Delete Note API is working');
});

// Create Note API
app.post('/api/notes', async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await noteModel.create({
            title,
            content
        });

        res.status(201).json({
            message: 'Note created successfully',
            note
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = app;