import { format, parse, isValid, isPast, isFuture, isAfter, isBefore } from "date-fns";
import { fr } from "date-fns/locale";


export const DATE_FORMATS = {
  ISO: "yyyy-MM-dd",
  ISO_WITH_TIME: "yyyy-MM-dd'T'HH:mm:ss", // ISO 8601 with time
  ISO_WITH_TIME_MS: "yyyy-MM-dd'T'HH:mm:ss.SSS", // ISO 8601 with milliseconds
  DISPLAY: "dd/MM/yyyy", // DD/MM/YYYY
  DISPLAY_WITH_TIME: "dd/MM/yyyy HH:mm", // DD/MM/YYYY HH:mm
  FRENCH_LONG: "d MMMM yyyy", // 18 septembre 2025
  FRENCH_SHORT: "dd/MM/yyyy", // 18/09/2025
  FRENCH_WITH_TIME: "d MMMM yyyy 'à' HH:mm", // 18 septembre 2025 à 14:30
  FRENCH_SHORT_WITH_TIME: "dd/MM/yyyy 'à' HH:mm", // 18/09/2025 à 14:30
  TIME_24: "HH:mm", // 14:30
  TIME_12: "hh:mm a", // 02:30 PM
  TIME_24_WITH_SECONDS: "HH:mm:ss", // 14:30:45
  TIME_12_WITH_SECONDS: "hh:mm:ss a", // 02:30:45 PM
} as const;

/**
 * Parse a date string (ISO format) or Date object to Date
 */
export function parseDate(date: string | Date | null | undefined): Date | null {
  if (!date) return null;
  if (date instanceof Date) {
    return isValid(date) ? date : null;
  }
  const parsed = new Date(date);
  return isValid(parsed) ? parsed : null;
}

/**
 * Convert date from DD/MM/YYYY format to ISO string (yyyy-MM-dd)
 * Used for form inputs that use DD/MM/YYYY format
 */
export function formatDateToISO(dateStr: string): string {
  if (!dateStr) return "";
  
  try {
    // Parse DD/MM/YYYY format
    const parsed = parse(dateStr, DATE_FORMATS.DISPLAY, new Date(), { locale: fr });
    if (!isValid(parsed)) return "";
    return format(parsed, DATE_FORMATS.ISO);
  } catch {
    return "";
  }
}

/**
 * Convert date from ISO string (yyyy-MM-dd) to DD/MM/YYYY format
 * Used for form inputs that use DD/MM/YYYY format
 */
export function formatDateFromISO(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  
  try {
    const date = parseDate(dateStr);
    if (!date) return "";
    return format(date, DATE_FORMATS.DISPLAY);
  } catch {
    return "";
  }
}

/**
 * Format date to French long format (e.g., "18 septembre 2025")
 */
export function formatDateFrenchLong(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.FRENCH_LONG, { locale: fr });
  } catch {
    return "";
  }
}

/**
 * Format date to French short format (e.g., "18/09/2025")
 */
export function formatDateFrenchShort(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.FRENCH_SHORT);
  } catch {
    return "";
  }
}

/**
 * Format date with time in French format (e.g., "18 septembre 2025 à 14:30")
 */
export function formatDateWithTime(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.FRENCH_WITH_TIME, { locale: fr });
  } catch {
    return "";
  }
}

/**
 * Format date to ISO string (yyyy-MM-dd)
 */
export function formatDateToISOString(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.ISO);
  } catch {
    return "";
  }
}

/**
 * Check if a date is in the past
 */
export function isDatePast(date: string | Date | null | undefined): boolean {
  if (!date) return false;
  
  const parsed = parseDate(date);
  if (!parsed) return false;
  
  return isPast(parsed);
}

/**
 * Check if a date is in the future
 */
export function isDateFuture(date: string | Date | null | undefined): boolean {
  if (!date) return false;
  
  const parsed = parseDate(date);
  if (!parsed) return false;
  
  return isFuture(parsed);
}

/**
 * Check if date1 is after date2
 */
export function isDateAfter(
  date1: string | Date | null | undefined,
  date2: string | Date | null | undefined
): boolean {
  if (!date1 || !date2) return false;
  
  const parsed1 = parseDate(date1);
  const parsed2 = parseDate(date2);
  
  if (!parsed1 || !parsed2) return false;
  
  return isAfter(parsed1, parsed2);
}

/**
 * Check if date1 is before date2
 */
export function isDateBefore(
  date1: string | Date | null | undefined,
  date2: string | Date | null | undefined
): boolean {
  if (!date1 || !date2) return false;
  
  const parsed1 = parseDate(date1);
  const parsed2 = parseDate(date2);
  
  if (!parsed1 || !parsed2) return false;
  
  return isBefore(parsed1, parsed2);
}

/**
 * Get today's date as ISO string (yyyy-MM-dd)
 */
export function getTodayISO(): string {
  return format(new Date(), DATE_FORMATS.ISO);
}

/**
 * Get formatted date based on common usage patterns
 * This is a helper that automatically formats dates for display
 */
export function formatDateForDisplay(date: string | Date | null | undefined): string {
  return formatDateFrenchShort(date);
}

/**
 * Format time in 24-hour format (e.g., "14:30")
 */
export function formatTime24(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.TIME_24);
  } catch {
    return "";
  }
}

/**
 * Format time in 12-hour format with AM/PM (e.g., "02:30 PM")
 */
export function formatTime12(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.TIME_12);
  } catch {
    return "";
  }
}

/**
 * Format time with seconds in 24-hour format (e.g., "14:30:45")
 */
export function formatTime24WithSeconds(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.TIME_24_WITH_SECONDS);
  } catch {
    return "";
  }
}

/**
 * Format time with seconds in 12-hour format (e.g., "02:30:45 PM")
 */
export function formatTime12WithSeconds(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.TIME_12_WITH_SECONDS);
  } catch {
    return "";
  }
}

/**
 * Format date and time in French format with long date (e.g., "18 septembre 2025 à 14:30")
 * Same as formatDateWithTime, kept for consistency
 */
export function formatDateTimeLong(date: string | Date | null | undefined): string {
  return formatDateWithTime(date);
}

/**
 * Format date and time in French format with short date (e.g., "18/09/2025 à 14:30")
 */
export function formatDateTimeShort(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.FRENCH_SHORT_WITH_TIME, { locale: fr });
  } catch {
    return "";
  }
}

/**
 * Format date and time in display format (e.g., "18/09/2025 14:30")
 */
export function formatDateTimeDisplay(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.DISPLAY_WITH_TIME);
  } catch {
    return "";
  }
}

/**
 * Format date and time to ISO string with time (e.g., "2025-09-18T14:30:00")
 */
export function formatDateTimeToISO(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.ISO_WITH_TIME);
  } catch {
    return "";
  }
}

/**
 * Format date and time to ISO string with milliseconds (e.g., "2025-09-18T14:30:00.000")
 */
export function formatDateTimeToISOWithMs(date: string | Date | null | undefined): string {
  if (!date) return "";
  
  try {
    const parsed = parseDate(date);
    if (!parsed) return "";
    return format(parsed, DATE_FORMATS.ISO_WITH_TIME_MS);
  } catch {
    return "";
  }
}

/**
 * Parse time string (HH:mm or HH:mm:ss) and return Date object
 * Uses today's date as base
 */
export function parseTime(timeStr: string): Date | null {
  if (!timeStr) return null;
  
  try {
    const timeFormats = [
      DATE_FORMATS.TIME_24,
      DATE_FORMATS.TIME_24_WITH_SECONDS,
    ];
    
    for (const timeFormat of timeFormats) {
      const parsed = parse(timeStr, timeFormat, new Date(), { locale: fr });
      if (isValid(parsed)) {
        return parsed;
      }
    }
    
    return null;
  } catch {
    return null;
  }
}

/**
 * Get current time in 24-hour format (e.g., "14:30")
 */
export function getCurrentTime24(): string {
  return format(new Date(), DATE_FORMATS.TIME_24);
}

/**
 * Get current time in 12-hour format (e.g., "02:30 PM")
 */
export function getCurrentTime12(): string {
  return format(new Date(), DATE_FORMATS.TIME_12);
}

/**
 * Get current date and time as ISO string with time
 */
export function getNowISO(): string {
  return format(new Date(), DATE_FORMATS.ISO_WITH_TIME);
}

