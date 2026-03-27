import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

// Log de debug para desenvolvimento
if (import.meta.env.DEV) {
  worker.events.on('request:start', ({ request }) => {
    console.log('[MSW] Interceptada:', request.method, request.url);
  });
}
