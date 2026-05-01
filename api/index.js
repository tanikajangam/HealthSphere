import express from 'express';

// Adjust this path exactly to wherever your apiRouter is exported.
// Based on your previous message, it looks like it's in server/src/routes/api.js
import { apiRouter } from '../server/src/routes/api.js'; 

const app = express();

// Global middleware for parsing JSON bodies in your requests
app.use(express.json());

// Mount your existing router to handle any requests starting with /api
app.use('/api', apiRouter);

// IMPORTANT: Export the app for Vercel. Do not use app.listen() here!
export default app;