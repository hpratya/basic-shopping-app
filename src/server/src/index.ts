import express from 'express';
import session from 'express-session';
import cacheService from './services/cache';

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

// Initialize Redis connection
cacheService.connect().catch(console.error);

// Session middleware setup
app.use(session({
    secret: process.env.SESSION_SECRET || 'default_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});