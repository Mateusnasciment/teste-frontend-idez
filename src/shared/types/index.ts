/**
 * Tipos Compartilhados
 */

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type AsyncState<T> = {
  data?: T;
  error?: Error;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
};

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

/**
 * Props comuns para componentes
 */
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Configurações da aplicação
 */
export interface AppConfig {
  readonly appName: string;
  readonly apiBaseUrl: string;
  readonly environment: 'development' | 'staging' | 'production';
  readonly features: {
    readonly enableMocks: boolean;
    readonly enableLogging: boolean;
    readonly enableAnalytics: boolean;
  };
}
