declare global {
  interface Window {
    __APP_CONFIG__?: {
      apiBaseUrl?: string;
    };
  }
}

const configuredApiBaseUrl = window.__APP_CONFIG__?.apiBaseUrl?.trim();
export const apiBaseUrl = (configuredApiBaseUrl || '/api').replace(/\/+$/, '');
