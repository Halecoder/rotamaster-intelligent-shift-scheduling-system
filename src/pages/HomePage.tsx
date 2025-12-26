import React, { useEffect } from 'react';
import { Calendar, Settings, ChevronLeft, ChevronRight, UserPlus, RefreshCw } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useRotaStore } from '@/lib/store';
import { AppLayout } from '@/components/layout/AppLayout';
import { ScheduleGrid } from '@/components/ScheduleGrid';
import { AdminPanel } from '@/components/AdminPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ApiResponse, WeeklySchedule, Staff, Round, SystemConfig } from '@shared/types';
import { format } from 'date-fns';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  const currentDate = useRotaStore((s) => s.currentDate);
  const nextWeek = useRotaStore((s) => s.nextWeek);
  const prevWeek = useRotaStore((s) => s.prevWeek);
  const resetToToday = useRotaStore((s) => s.resetToToday);
  const viewMode = useRotaStore((s) => s.viewMode);
  const setViewMode = useRotaStore((s) => s.setViewMode);
  const { data: scheduleData, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['schedule', currentDate.toISOString()],
    queryFn: async () => {
      const res = await fetch(`/api/schedule?date=${currentDate.toISOString()}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const json = (await res.json()) as ApiResponse<WeeklySchedule>;
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
  });
  const { data: globalData } = useQuery({
    queryKey: ['globalData'],
    queryFn: async () => {
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const json = await res.json() as ApiResponse<{staff: Staff[], rounds: Round[], config: SystemConfig}>;
      if (!json.success) throw new Error(json.error);
      return json.data ?? {staff: [], rounds: [], config: {anchorDate: new Date().toISOString(), rotationOrderIds: []}};
    },
  });
  return (
    <AppLayout container>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">RotaMaster</h1>
            <p className="text-muted-foreground">Intelligent shift rotation management</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={prevWeek}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="min-w-[140px]" onClick={resetToToday}>
              {format(currentDate, 'MMM d, yyyy')}
            </Button>
            <Button variant="outline" size="icon" onClick={nextWeek}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => refetch()}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </header>
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)} className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Dashboard
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Settings className="h-4 w-4" /> Configuration
            </TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard" className="mt-6">
            {isLoading ? (
              <div className="h-[400px] w-full bg-muted animate-pulse rounded-lg" />
            ) : isError ? (
              <div className="flex flex-col items-center justify-center h-[400px] border rounded-lg bg-muted/50">
                <RefreshCw className="h-12 w-12 animate-spin text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Failed to load schedule</h3>
                <p className="text-muted-foreground mb-4 max-w-md text-center">
                  {error instanceof Error ? error.message : 'An unexpected error occurred'}
                </p>
                <Button onClick={() => refetch()} variant="outline">
                  Try Again
                </Button>
              </div>
            ) : !scheduleData ? (
              <div className="flex flex-col items-center justify-center h-[400px] border rounded-lg bg-muted/50">
                <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No schedule available</h3>
                <p className="text-muted-foreground text-center">
                  No schedule data found for the selected week.
                </p>
              </div>
            ) : (
              <ScheduleGrid
                schedule={scheduleData}
                staff={globalData?.staff ?? []}
              />
            )}
          </TabsContent>
          <TabsContent value="admin" className="mt-6">
            <AdminPanel />
          </TabsContent>
        </Tabs>
      </div>
      <Toaster richColors />
    </AppLayout>
  );
}