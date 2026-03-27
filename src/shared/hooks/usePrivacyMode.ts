import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'privacy_mode_enabled';

export const usePrivacyMode = () => {
  const [isPrivacyMode, setIsPrivacyMode] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(isPrivacyMode));
    } catch (error) {
      console.error('[PrivacyMode] Erro ao salvar preferência:', error);
    }
  }, [isPrivacyMode]);

  const togglePrivacyMode = useCallback(() => {
    setIsPrivacyMode(prev => !prev);
  }, []);

  const enablePrivacyMode = useCallback(() => {
    setIsPrivacyMode(true);
  }, []);

  const disablePrivacyMode = useCallback(() => {
    setIsPrivacyMode(false);
  }, []);

  const formatValue = useCallback(
    (value: number | string, formatter: (v: number | string) => string): string => {
      if (isPrivacyMode) {
        return '••••••';
      }
      return formatter(value);
    },
    [isPrivacyMode]
  );

  return {
    isPrivacyMode,
    togglePrivacyMode,
    enablePrivacyMode,
    disablePrivacyMode,
    formatValue,
  };
};
