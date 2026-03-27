/**
 * Utility para manipulação segura de classes CSS
 * Utiliza tailwind-merge para merge inteligente de classes
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina classes CSS de forma inteligente
 * @param inputs - Classes a serem combinadas
 * @returns String de classes combinadas
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Gera classes condicionais
 * @param conditions - Objeto com condições e classes
 * @returns String de classes que atendem às condições
 */
export function conditionalClasses(conditions: Record<string, boolean | undefined>): string {
  return Object.entries(conditions)
    .filter(([_, value]) => value)
    .map(([key]) => key)
    .join(' ');
}
