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
        id: Date.now(),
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

app.delete('/data/:id', (req, res) => {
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
    const id = parseInt(req.params.id, 10);
    const filtered = existingData.filter(item => item.id !== id);
    fs.writeFileSync(path.join(__dirname, 'database.json'), JSON.stringify(filtered, null, 2));
    res.json({ success: true, message: 'Data deleted' });
});

app.delete('/data', (req, res) => {
    fs.writeFileSync(path.join(__dirname, 'database.json'), JSON.stringify([], null, 2));
    res.json({ success: true, message: 'All data deleted' });
});

app.post('/import', (req, res) => {
    const newData = req.body.data; // array of {name, city, people}
    if (!Array.isArray(newData)) {
        return res.json({ success: false, message: 'Invalid data format' });
    }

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

    // Assign new IDs and add timestamps
    newData.forEach(item => {
        existingData.push({
            id: Date.now() + Math.random(),
            name: item.name || '',
            city: item.city || '',
            people: parseInt(item.people) || 0,
            timestamp: new Date().toISOString()
        });
    });

    fs.writeFileSync(path.join(__dirname, 'database.json'), JSON.stringify(existingData, null, 2));
    res.json({ success: true, message: `${newData.length} entries imported`, count: newData.length });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});