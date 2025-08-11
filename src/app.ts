import express from 'express';
import morgan from 'morgan';
import * as fs from 'node:fs';
import { libRouter } from './routes/libRouter.ts';
import { errorHandler } from './errorHandler/errorHandler.ts';

export const app = express();

const logStream = fs.createWriteStream('access.log', { flags: 'a' });

// ===== Middleware =====
app.use(express.json());
app.use(morgan('dev'));
app.use(morgan('combined', { stream: logStream }));

// ===== Health-check =====
app.get('/health', (_req, res) => res.send('OK'));

// ===== Routers =====
app.use('/api', libRouter);

// ===== 404 =====
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// ===== Error Handler (must be last) =====
app.use(errorHandler);
