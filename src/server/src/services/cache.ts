import { createClient } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

class CacheService {
    private client;

    constructor() {
        this.client = createClient({
            url: process.env.REDIS_URL || 'redis://localhost:6379'
        });

        this.client.on('error', (err) => console.error('Redis Client Error', err));
        this.client.on('connect', () => console.log('Connected to Redis'));
    }

    async connect() {
        await this.client.connect();
    }

    async set(key: string, value: any, expiration?: number) {
        await this.client.set(key, JSON.stringify(value));
        if (expiration) {
            await this.client.expire(key, expiration);
        }
    }

    async get(key: string) {
        const value = await this.client.get(key);
        return value ? JSON.parse(value) : null;
    }

    async delete(key: string) {
        await this.client.del(key);
    }
}

export default new CacheService();