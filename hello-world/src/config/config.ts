import { logger } from '../logger';
import { getSecretValue } from '../utils';

export class Configuration {
    private static instance: Configuration;
    private static initialized = false;
    private config: Map<string, string> = new Map<string, string>();
    private constructor() {}

    static getInstance(): Configuration {
        if (!Configuration.instance) {
            Configuration.instance = new Configuration();
        }
        return Configuration.instance;
    }

    async initialize(): Promise<void> {
        if (!Configuration.initialized) {
            await this.fetchSecrets();
            Configuration.initialized = true;
        }
    }

    private async fetchSecrets(): Promise<void> {
        const secretName = 'secrets/SAM_PROJECTS';
        const secrets = await getSecretValue(secretName);
        logger.info({ secrets });
        this.config.set('MONGO_URI', secrets.MONGO_URI);
    }

    getValue(key: string): string | undefined {
        if (this.config.has(key)) {
            return this.config.get(key) as string;
        }
    }

    setValue(key: string, value: string): void {
        this.config.set(key, value);
    }
}

export const config = Configuration.getInstance();
