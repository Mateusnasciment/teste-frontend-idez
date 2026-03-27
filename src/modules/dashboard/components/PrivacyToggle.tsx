/**
 * Botão de Modo de Privacidade
 * Permite esconder/mostrar valores sensíveis
 */

import React from 'react';
import { usePrivacyMode } from '@shared/hooks/usePrivacyMode';
import { Eye, EyeOff } from 'lucide-react';

interface PrivacyToggleProps {
  className?: string;
}

export const PrivacyToggle: React.FC<PrivacyToggleProps> = ({ className = '' }) => {
  const { isPrivacyMode, togglePrivacyMode } = usePrivacyMode();

  return (
    <button
      onClick={togglePrivacyMode}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
        isPrivacyMode
          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
          : 'bg-muted text-muted-foreground hover:bg-muted/90'
      } ${className}`}
      title={isPrivacyMode ? 'Mostrar valores' : 'Esconder valores'}
      aria-label={isPrivacyMode ? 'Mostrar valores' : 'Esconder valores'}
    >
      {isPrivacyMode ? (
        <EyeOff className="w-4 h-4" />
      ) : (
        <Eye className="w-4 h-4" />
      )}
      <span className="text-sm font-medium">
        {isPrivacyMode ? 'Valores Ocultos' : 'Valores Visíveis'}
      </span>
    </button>
  );
};

/**
 * Componente para exibir valores com opção de privacidade
 */
interface PrivacyValueProps {
  value: string | number;
  formatter?: (value: number) => string;
  className?: string;
  fallback?: string;
}

export const PrivacyValue: React.FC<PrivacyValueProps> = ({
  value,
  formatter,
  className = '',
  fallback = '••••••',
}) => {
  const { isPrivacyMode } = usePrivacyMode();

  if (isPrivacyMode) {
    return <span className={className}>{fallback}</span>;
  }

  const displayValue = typeof value === 'number' && formatter
    ? formatter(value)
    : String(value);

  return (
    <span className={className}>
      {displayValue}
    </span>
  );
};

/**
 * Hook para usar o contexto de privacidade em componentes
 */
export { usePrivacyMode };
