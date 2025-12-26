import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Staff, Round, SystemConfig, ApiResponse } from '@shared/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Save, Users, Layers, ListOrdered } from 'lucide-react';
import { toast } from 'sonner';
import { Checkbox } from '@/components/ui/checkbox';
import { RefreshCw } from 'lucide-react';

type GlobalData = {
  staff: Staff[];
  rounds: Round[];
  config: SystemConfig;
};
export function AdminPanel() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['globalData'],
    queryFn: async () => {
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ApiResponse<{ staff: Staff[], rounds: Round[], config: SystemConfig }>;
      if (!json.success) throw new Error(json.error ?? 'API error');
      if (json.data === undefined) {
        return { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } };
      }
      return json.data;
    },
  });
  const staffMutation = useMutation({
    mutationFn: (newStaff: Staff[]) => fetch('/api/staff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStaff)
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['globalData'] });
      toast.success('Staff list updated');
    }
  });
  const roundMutation = useMutation({
    mutationFn: (rounds: Round[]) => fetch('/api/rounds', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rounds) 
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['globalData'] });
      toast.success('Rounds updated');
    }
  });
  if (isLoading) {
    return <div className="h-[400px] w-full bg-muted animate-pulse rounded-lg" />;
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] border rounded-lg bg-muted/50">
        <RefreshCw className="h-12 w-12 animate-spin text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Failed to load configuration</h3>
        <p className="text-muted-foreground mb-4 max-w-md text-center">
          {error instanceof Error ? error.message : 'An unexpected error occurred'}
        </p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] border rounded-lg bg-muted/50">
        <Layers className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No configuration data</h3>
        <p className="text-muted-foreground text-center">
          Configuration is empty. Create staff and rounds to get started.
        </p>
      </div>
    );
  }
  const handleAddStaff = () => {
    const name = prompt('Enter staff name:');
    if (name) {
      const newStaff = [...data.staff, { id: crypto.randomUUID(), name, email: `${name.toLowerCase().replace(' ', '.')}@example.com` }];
      queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => ({
        ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
        staff: newStaff
      }));
      staffMutation.mutate(newStaff);
    }
  };
  const handleRemoveStaff = (id: string) => {
    const newStaff = data.staff.filter(s => s.id !== id);
    queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => ({
      ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
      staff: newStaff
    }));
    staffMutation.mutate(newStaff);
  };
  const handleCreateRound = () => {
    const name = prompt('Enter round name:');
    if (name) {
      const newRound = { id: crypto.randomUUID(), name, monStaffIds: [], friStaffIds: [] };
      const newRounds = [...data.rounds, newRound];
      queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => ({
        ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
        rounds: newRounds
      }));
      roundMutation.mutate(newRounds);
    }
  };

  const updateRoundMon = (roundId: string, staffId: string, checked: boolean) => {
    queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => {
      if (!old?.rounds) {
        return old;
      }
      return {
        ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
        rounds: old.rounds.map((r: Round) => r.id === roundId ? {
          ...r,
          monStaffIds: checked
            ? [...r.monStaffIds, staffId]
            : r.monStaffIds.filter((id: string) => id !== staffId)
        } : r)
      };
    });
    roundMutation.mutate(data.rounds.map((r: Round) => r.id === roundId ? {
      ...r,
      monStaffIds: checked
        ? [...r.monStaffIds, staffId]
        : r.monStaffIds.filter((id: string) => id !== staffId)
    } : r));
  };

  const updateRoundFri = (roundId: string, staffId: string, checked: boolean) => {
    queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => {
      if (!old?.rounds) {
        return old;
      }
      return {
        ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
        rounds: old.rounds.map((r: Round) => r.id === roundId ? {
          ...r,
          friStaffIds: checked
            ? [...r.friStaffIds, staffId]
            : r.friStaffIds.filter((id: string) => id !== staffId)
        } : r)
      };
    });
    roundMutation.mutate(data.rounds.map((r: Round) => r.id === roundId ? {
      ...r,
      friStaffIds: checked
        ? [...r.friStaffIds, staffId]
        : r.friStaffIds.filter((id: string) => id !== staffId)
    } : r));
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" /> Staff Roster</CardTitle>
            <Button size="sm" onClick={handleAddStaff}><Plus className="h-4 w-4 mr-1" /> Add</Button>
          </div>
          <CardDescription>Manage the pool of available personnel.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {data.staff.map(s => (
              <div key={s.id} className="flex items-center justify-between p-2 border rounded-md group hover:bg-accent transition-colors">
                <span>{s.name}</span>
                <Button variant="ghost" size="icon" onClick={() => handleRemoveStaff(s.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5" /> Rounds Definition</CardTitle>
            <Button size="sm" onClick={handleCreateRound}><Plus className="h-4 w-4 mr-1" /> New Round</Button>
          </div>
          <CardDescription>Configure which staff cover Mon/Fri shifts.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.rounds.map(round => (
              <div key={round.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-indigo-600">{round.name}</h4>
                  <Button variant="ghost" size="icon" onClick={() => {
                    const newRounds = data.rounds.filter(r => r.id !== round.id);
                    queryClient.setQueryData(['globalData'], (old: GlobalData | undefined) => ({
                      ...((old ?? { staff: [], rounds: [], config: { anchorDate: new Date().toISOString(), rotationOrderIds: [] } }) as GlobalData),
                      rounds: newRounds
                    }));
                    roundMutation.mutate(newRounds);
                  }}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-bold uppercase mb-2 block">Monday Team</Label>
                    <div className="space-y-1">
                      {data.staff.map(s => (
                        <div key={s.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={`mon-${round.id}-${s.id}`}
                            checked={round.monStaffIds.includes(s.id)}
                            onCheckedChange={(checked) => updateRoundMon(round.id, s.id, !!checked)}
                          />
                          <label htmlFor={`mon-${round.id}-${s.id}`} className="text-sm">{s.name}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs font-bold uppercase mb-2 block">Friday Team</Label>
                    <div className="space-y-1">
                      {data.staff.map(s => (
                        <div key={s.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={`fri-${round.id}-${s.id}`}
                            checked={round.friStaffIds.includes(s.id)}
                            onCheckedChange={(checked) => updateRoundFri(round.id, s.id, !!checked)}
                          />
                          <label htmlFor={`fri-${round.id}-${s.id}`} className="text-sm">{s.name}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}