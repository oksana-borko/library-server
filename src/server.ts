import { app } from './app.ts';
import { PORT } from './config/libConfig.ts';
import type { Server } from 'http';

export const launchServer = (): Server => {
    const server = app.listen(PORT, '0.0.0.0', () => {
        const addr = server.address();
        const shown = typeof addr === 'string' ? addr : `http://localhost:${addr?.port ?? PORT}`;
        console.log(`🚀 server is running on ${shown}`);
    });
    return server;
};
