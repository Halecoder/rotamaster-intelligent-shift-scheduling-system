import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { startOfWeek, addWeeks, format } from "date-fns"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
/**
 * Normalizes a date to the start of its week (Monday)
 */
export function getMonday(date: Date = new Date()): Date {
  return startOfWeek(date, { weekStartsOn: 1 });
}
/**
 * Returns a human readable range for the week
 */
export function getWeekRange(monday: Date): string {
  const friday = new Date(monday);
  friday.setDate(friday.getDate() + 4);
  return `${format(monday, 'MMM d')} - ${format(friday, 'MMM d, yyyy')}`;
}