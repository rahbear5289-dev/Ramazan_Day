import express from 'express';

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Placeholder routes for future implementation

// User routes
router.get('/users', (req, res) => {
    res.json({ message: 'Get all users - Coming soon' });
});

router.post('/users', (req, res) => {
    res.json({ message: 'Create user - Coming soon' });
});

// Alarm routes
router.get('/alarms', (req, res) => {
    res.json({ message: 'Get all alarms - Coming soon' });
});

router.post('/alarms', (req, res) => {
    res.json({ message: 'Create alarm - Coming soon' });
});

// List routes
router.get('/lists', (req, res) => {
    res.json({ message: 'Get all lists - Coming soon' });
});

router.post('/lists', (req, res) => {
    res.json({ message: 'Create list - Coming soon' });
});

// Todo routes
router.get('/todos', (req, res) => {
    res.json({ message: 'Get all todos - Coming soon' });
});

router.post('/todos', (req, res) => {
    res.json({ message: 'Create todo - Coming soon' });
});

// Prayer times routes
router.get('/prayer-times', (req, res) => {
    const { location, year } = req.query;
    res.json({
        message: 'Get prayer times - Coming soon',
        location: location || 'Mumbai',
        year: year || '2026'
    });
});

router.get('/prayer-times/current', (req, res) => {
    res.json({
        message: 'Get current prayer times - Coming soon',
        date: new Date().toISOString().split('T')[0]
    });
});

export default router;
