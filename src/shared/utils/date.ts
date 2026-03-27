import {
  format,
  parseISO,
  isValid,
  isToday,
  isYesterday,
  isThisWeek,
  isThisMonth,
  differenceInDays,
  startOfMonth,
  endOfMonth,
  subMonths,
  getMonth,
  getYear,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    throw new Error('Data inválida');
  }

  return format(dateObj, 'dd/MM/yyyy', { locale: ptBR });
};

export const formatDateTime = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    throw new Error('Data inválida');
  }

  return format(dateObj, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
};

export const formatRelativeDate = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    return formatDate(date);
  }

  if (isToday(dateObj)) {
    return 'Hoje';
  }

  if (isYesterday(dateObj)) {
    return 'Ontem';
  }

  if (isThisWeek(dateObj)) {
    return format(dateObj, 'EEEE', { locale: ptBR });
  }

  if (isThisMonth(dateObj)) {
    return format(dateObj, "dd 'de' MMMM", { locale: ptBR });
  }

  return formatDate(date);
};

export const formatMonthYear = (date: string | Date): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (!isValid(dateObj)) {
    throw new Error('Data inválida');
  }

  return format(dateObj, 'MMMM yyyy', { locale: ptBR });
};

export const getStartOfMonth = (date: string | Date = new Date()): Date => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return startOfMonth(dateObj);
};

export const getEndOfMonth = (date: string | Date = new Date()): Date => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return endOfMonth(dateObj);
};

export const isPastDate = (date: string | Date): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateObj < new Date();
};

export const isFutureDate = (date: string | Date): boolean => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateObj > new Date();
};

export const getDaysDifference = (fromDate: string | Date, toDate: string | Date = new Date()): number => {
  const from = typeof fromDate === 'string' ? parseISO(fromDate) : fromDate;
  const to = typeof toDate === 'string' ? parseISO(toDate) : toDate;
  return differenceInDays(to, from);
};

export const groupByMonthYear = (dates: (string | Date)[]): Map<string, (string | Date)[]> => {
  const groups = new Map<string, (string | Date)[]>();

  dates.forEach((date) => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    const key = `${getMonth(dateObj)}-${getYear(dateObj)}`;

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key)?.push(date);
  });

  return groups;
};

export const getLastMonths = (months: number, fromDate: Date = new Date()): Date[] => {
  const result: Date[] = [];

  for (let i = 0; i < months; i++) {
    result.unshift(subMonths(fromDate, i));
  }

  return result;
};

export const isValidISODate = (dateString: string): boolean => {
  const date = parseISO(dateString);
  return isValid(date);
};

export const timestampToISO = (timestamp: number): string => {
  return new Date(timestamp).toISOString();
};
