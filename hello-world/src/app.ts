import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import middy from '@middy/core';
import inputOutputLogger from '@middy/input-output-logger';
import { logger } from './logger';
import { config } from './config';
import { Database } from './database';
import { Profile } from './models/profile.model';

const database = Database.getInstance();

process.on('SIGTERM', async () => {
    logger.info('SIGTERM received, closing database connection...');
    await database.disconnect();
});

export const lambdaHandler = middy<APIGatewayProxyEvent, APIGatewayProxyResult>()
    .use(
        inputOutputLogger({
            logger: logger.info.bind(logger),
        }),
    )
    .handler(async (event, context) => {
        console.log({ event, context });
        await config.initialize();
        await database.connect();
        const profiles = await Profile.find({});
        logger.info(profiles);
        const response: APIGatewayProxyResult = {
            statusCode: 200,
            body: JSON.stringify({
                profiles,
                message: 'hello world',
            }),
        };
        return response;
    });
