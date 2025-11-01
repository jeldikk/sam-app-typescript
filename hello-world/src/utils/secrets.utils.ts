import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

export async function getSecretValue(secretName: string) {
    let response;
    try {
        const client = new SecretsManagerClient({ region: 'ap-south-1' });
        const command = new GetSecretValueCommand({ SecretId: secretName });
        response = await client.send(command);
    } catch (err) {
        throw err;
    }

    return JSON.parse(response.SecretString || '{}');
}
