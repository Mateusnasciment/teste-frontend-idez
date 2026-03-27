/**
 * Servidor MSW para Testes
 * 
 * Configura o MSW para rodar em ambiente Node.js durante testes.
 */

import { setupServer } from 'msw/node';
import { handlers } from '../../src/mocks/handlers';

export const server = setupServer(...handlers);
