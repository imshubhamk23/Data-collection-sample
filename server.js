const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/data', (req, res) => {
    try {
        const dbPath = path.join(__dirname, 'database.json');
        if (fs.existsSync(dbPath)) {
            const rawData = fs.readFileSync(dbPath, 'utf8');
            const data = JSON.parse(rawData);
            res.json(data);
        } else {
            res.json([]);
        }
    } catch (e) {
        res.json([]);
    }
});

app.post('/submit', (req, res) => {
    console.log('Request body:', req.body);
    const data = {
        name: req.body.name,
        city: req.body.city,
        people: parseInt(req.body.people),
        timestamp: new Date().toISOString()
    };

    let existingData = [];
    try {
        const dbPath = path.join(__dirname, 'database.json');
        if (fs.existsSync(dbPath)) {
            const rawData = fs.readFileSync(dbPath, 'utf8');
            existingData = JSON.parse(rawData);
            if (!Array.isArray(existingData)) existingData = [];
        }
    } catch (e) {
        existingData = [];
    }

    existingData.push(data);

    fs.writeFileSync(path.join(__dirname, 'database.json'), JSON.stringify(existingData, null, 2));
    res.json({ success: true, message: 'Data saved successfully!' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});