import 'dotenv/config';
import { connectMongo } from './config/mongo.ts';
import { launchServer } from './server.ts';
import mongoose from 'mongoose';
import * as readline from 'node:readline';
import type { Server } from 'http';

(async () => {
    const useMongo = process.env.USE_MONGO === 'true';


    if (process.platform === 'win32' && process.stdin.isTTY) {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        rl.on('SIGINT', () => {
            process.emit('SIGINT' as any);
        });
    }

    let closing = false;
    let server: Server | undefined;

    const graceful = async (reason: string) => {
        if (closing) return;
        closing = true;
        console.log(`⏹ stop server... (${reason})`);


        if (server) {
            await new Promise<void>((resolve) => {
                server!.close(async () => {
                    try {
                        if (useMongo) {
                            await mongoose.connection.close();
                            console.log('🔌 connection with MongoDB shut down');
                        }
                    } finally {
                        resolve();
                    }
                });
            });
        } else if (useMongo) {

            await mongoose.connection.close().catch(() => void 0);
        }

        process.exit(0);
    };

    try {
        if (useMongo) await connectMongo();
        server = launchServer();

        process.once('SIGINT', () => graceful('SIGINT'));
        process.once('SIGTERM', () => graceful('SIGTERM'));

        // Fallback: если процесс завершается без сигнала
        process.once('exit', (code) => {
            if (!closing) console.log(`🔚 process exit (${code})`);
        });
    } catch (err) {
        console.error('Fatal startup error:', (err as Error).message);
        process.exit(1);
    }
})();
