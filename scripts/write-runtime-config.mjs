import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

async function readLocalApiBaseUrl() {
  try {
    const envFile = await readFile(new URL('../.env', import.meta.url), 'utf8');
    const match = /^\s*(?:export\s+)?API_BASE_URL\s*=\s*(.*?)\s*$/m.exec(envFile);
    const value = match?.[1];

    if (!value) {
      return undefined;
    }

    return value.replace(/^(["'])(.*)\1$/, '$2').trim();
  } catch (error) {
    if (error.code === 'ENOENT') {
      return undefined;
    }
    throw error;
  }
}

const vercelApiBaseUrl = process.env.API_BASE_URL?.trim();

if (process.env.VERCEL && !vercelApiBaseUrl) {
  throw new Error(
    'API_BASE_URL is missing for this Vercel build. In Vercel, open Project Settings > Environment Variables and set API_BASE_URL to your public HTTPS backend URL ending in /api (for example https://<ngrok-host>.ngrok-free.app/api). Set it for every deployment environment you use, then redeploy. Vercel cannot reach localhost on your PC.',
  );
}

const apiBaseUrl =
  vercelApiBaseUrl || (process.env.VERCEL ? undefined : await readLocalApiBaseUrl());

if (apiBaseUrl) {
  let parsedUrl;
  try {
    parsedUrl = new URL(apiBaseUrl);
  } catch {
    throw new Error('API_BASE_URL must be an absolute URL, for example http://localhost:8400/api.');
  }

  const isLocalHttp =
    parsedUrl.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsedUrl.hostname);
  if (parsedUrl.protocol !== 'https:' && !isLocalHttp) {
    throw new Error('API_BASE_URL must use HTTPS, except for localhost during local development.');
  }
}

const config = { apiBaseUrl: apiBaseUrl || '/api' };
const outputPath = fileURLToPath(new URL('../public/runtime-config.js', import.meta.url));
const escapedApiBaseUrl = config.apiBaseUrl.replaceAll('\\', '\\\\').replaceAll("'", "\\'");

await writeFile(outputPath, `window.__APP_CONFIG__ = { apiBaseUrl: '${escapedApiBaseUrl}' };\n`);
