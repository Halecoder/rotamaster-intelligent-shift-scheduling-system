import React from 'react';
import { WeeklySchedule, Staff } from '@shared/types';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
interface ScheduleGridProps {
  schedule?: WeeklySchedule;
  staff: Staff[];
}
export function ScheduleGrid({ schedule, staff }: ScheduleGridProps) {
  if (!schedule) {
    return (
      <Card className="border-2 border-dashed border-muted">
        <CardContent className="p-8 text-center">
          <p className="text-lg font-medium text-muted-foreground">No shifts assigned this week</p>
        </CardContent>
      </Card>
    );
  }
  const days = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
  ] as const;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto">
      {days.map(({ key, label }) => {
        const dayData = schedule.days[key];
        if (!dayData) {
          return (
            <Card key={key} className="flex flex-col h-full border-t-4 border-t-gray-500 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">{label}</CardTitle>
                <p className="text-xs text-muted-foreground">No date</p>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground italic">No shifts assigned</p>
                </div>
              </CardContent>
            </Card>
          );
        }
        const assignedStaff = staff.filter((s) => (dayData.staffIds || []).includes(s.id));
        return (
          <Card key={key} className="flex flex-col h-full border-t-4 border-t-indigo-500 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">{label}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {dayData.date ? format(parseISO(dayData.date), 'MMM d') : 'No date'}
                </p>
              </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-2">
                {assignedStaff.length > 0 ? (
                  assignedStaff.map((s) => (
                    <div
                      key={s.id}
                      className="p-2 text-sm rounded-md bg-accent/50 border border-accent flex items-center gap-2"
                    >
                      <div className="h-2 w-2 rounded-full bg-indigo-500" />
                      <span className="font-medium">{s.name}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground italic">No shifts assigned</p>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
      <div className="md:col-span-5 mt-4 p-4 bg-muted/30 rounded-lg border border-dashed text-center">
        <p className="text-sm font-medium text-muted-foreground">
          Active Round: <span className="text-foreground font-bold">{schedule.roundName || 'None'}</span>
        </p>
      </div>
    </div>
  );
}