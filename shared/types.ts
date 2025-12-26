export interface Staff {
  id: string;
  name: string;
  email: string;
}
export interface Round {
  id: string;
  name: string;
  monStaffIds: string[];
  friStaffIds: string[];
}
export interface SystemConfig {
  anchorDate: string; // ISO format, usually a Monday
  rotationOrderIds: string[];
}
export interface DaySchedule {
  date: string; // ISO format
  staffIds: string[];
}
export interface WeeklySchedule {
  weekStartDate: string;
  roundName: string;
  days: {
    monday: DaySchedule;
    tuesday: DaySchedule;
    wednesday: DaySchedule;
    thursday: DaySchedule;
    friday: DaySchedule;
  };
}
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}