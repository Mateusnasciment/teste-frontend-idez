/**
 * Setup de Testes
 *
 * Configura ambiente de teste com Jest e React Testing Library.
 */

import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';

// Limpa mocks após cada teste
afterEach(() => {
  cleanup();
});

// Mock para matchMedia (necessário para alguns componentes do Radix)
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {}, // deprecated
    removeListener: () => {}, // deprecated
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Mock para IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as unknown as typeof IntersectionObserver;

// Suprime avisos de act() do React para bibliotecas de terceiros
// Estes avisos são comuns ao testar componentes do Radix UI e não indicam problemas reais
const originalError = console.error;
console.error = (...args: any[]) => {
  const message = args[0];
  
  // Ignora avisos sobre act() não envolvido
  if (
    typeof message === 'string' &&
    (message.includes('was not wrapped in act') ||
     message.includes('An update to') ||
     message.includes('Select') ||
     message.includes('SelectItemText'))
  ) {
    return;
  }
  
  // Ignora erros de ref e layout effects do Radix UI
  if (
    typeof message === 'string' &&
    (message.includes('commitAttachRef') ||
     message.includes('safelyAttachRef') ||
     message.includes('commitLayoutEffectOnFiber'))
  ) {
    return;
  }
  
  // Mantém outros erros
  originalError.apply(console, args);
};
