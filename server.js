const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/', (req,res) => {
    res.send('backend aktif');
});

// middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API untuk hitung fungsi y = ax + b
app.post('/hitung', (req, res) => {
    const { a, x, b } = req.body;
    const y = (a * x) + b;
    res.json({ hasil: y });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});