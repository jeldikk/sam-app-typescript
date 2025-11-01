import mongoose, { Connection } from 'mongoose';
import { config } from '../config';
import { logger } from '../logger';

export class Database {
    private static instance: Database;
    private conn: Connection | null;
    private constructor() {
        this.conn = null;
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public get isConnected(): boolean {
        return this.conn !== null && this.conn.readyState === 1; // 1 means connected
    }

    async connect(): Promise<void> {
        if (this.isConnected) {
            logger.info('Already connected to the database');
            return;
        }

        logger.info('Connecting to the database...');
        const mongoUri = config.getValue('MONGO_URI');
        if (!mongoUri) {
            throw new Error('MONGO_URI is not set in the configuration');
        }
        try {
            await mongoose.connect(mongoUri, {
                serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds if the server is not available
            });
            this.conn = mongoose.connection;

            logger.info('Database connection established successfully');
        } catch (error) {
            logger.error('Error connecting to the database', error);
            throw error;
        }
    }

    async disconnect(): Promise<void> {
        if (!this.isConnected) {
            logger.info('No active database connection to close');
            return;
        }

        logger.info('Closing database connection...');
        try {
            this.conn?.close();
            this.conn = null;
            logger.info('Database connection closed successfully');
        } catch (error) {
            logger.error('Error closing the database connection', error);
            throw error;
        }
    }
}
