import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import path from 'path';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Static files (before routes/404)
// Serve static files from the React app (Vite builds to ../dist)
const clientBuildPath = path.join(__dirname, '../dist');
app.use(express.static(clientBuildPath));

// Routes
app.use('/api', apiRoutes);

// Root route (API status)
app.get('/', (req, res, next) => {
    // If request accepts html and not json, it's likely a browser reload -> send index.html
    // But since we want / to show API status, we keep this.
    // However, for SPA, we usually want / to also serve index.html?
    // User wants both? usually /api is for API.
    // Let's keep / as API status for now, or move it to /api/status.
    // The user had / returning JSON.
    res.json({
        message: 'Ramadan App API Server',
        version: '1.0.0',
        status: 'running'
    });
});

// For any other request, serve React app (SPA support)
// usage: must be AFTER API routes but BEFORE 404 if we want to catch-all
app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});
