import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const apiBaseUrl = process.env.API_BASE_URL?.trim();

if (process.env.VERCEL && !apiBaseUrl) {
  throw new Error('Set the API_BASE_URL environment variable in Vercel before building.');
}

if (apiBaseUrl && !/^https:\/\/[^/]+(?:\/.*)?$/.test(apiBaseUrl)) {
  throw new Error('API_BASE_URL must be an HTTPS URL, for example https://example.ngrok.app/api.');
}

const config = { apiBaseUrl: apiBaseUrl || '/api' };
const outputPath = fileURLToPath(new URL('../public/runtime-config.js', import.meta.url));
const escapedApiBaseUrl = config.apiBaseUrl.replaceAll('\\', '\\\\').replaceAll("'", "\\'");

await writeFile(outputPath, `window.__APP_CONFIG__ = { apiBaseUrl: '${escapedApiBaseUrl}' };\n`);
