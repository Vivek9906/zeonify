import express from 'express';
import { join } from 'path';

const app = express();
const PORT = 3000;

// Serve static files from current directory
app.use(express.static(process.cwd()));

// Basic API endpoint
app.post('/api/contact', (req, res) => {
    res.json({ status: 'ok' });
});

// Fallback to index.html
app.get('*', (req, res) => {
    res.sendFile(join(process.cwd(), 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
