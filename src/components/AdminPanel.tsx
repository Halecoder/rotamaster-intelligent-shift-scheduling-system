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
export function AdminPanel() {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ['globalData'],
    queryFn: async () => {
      const res = await fetch('/api/data');
      const json = (await res.json()) as ApiResponse<{ staff: Staff[], rounds: Round[], config: SystemConfig }>;
      return json.data;
    },
  });
  const staffMutation = useMutation({
    mutationFn: (newStaff: Staff[]) => fetch('/api/staff', { method: 'POST', body: JSON.stringify(newStaff) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['globalData'] });
      toast.success('Staff list updated');
    }
  });
  const roundMutation = useMutation({
    mutationFn: (rounds: Round[]) => fetch('/api/rounds', { method: 'POST', body: JSON.stringify(rounds) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['globalData'] });
      toast.success('Rounds updated');
    }
  });
  if (!data) return <div>Loading config...</div>;
  const handleAddStaff = () => {
    const name = prompt('Enter staff name:');
    if (name) {
      staffMutation.mutate([...data.staff, { id: crypto.randomUUID(), name, email: `${name.toLowerCase().replace(' ', '.')}@example.com` }]);
    }
  };
  const handleRemoveStaff = (id: string) => {
    staffMutation.mutate(data.staff.filter(s => s.id !== id));
  };
  const handleCreateRound = () => {
    const name = prompt('Enter round name:');
    if (name) {
      roundMutation.mutate([...data.rounds, { id: crypto.randomUUID(), name, monStaffIds: [], friStaffIds: [] }]);
    }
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
                  <Button variant="ghost" size="icon" onClick={() => roundMutation.mutate(data.rounds.filter(r => r.id !== round.id))}>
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
                            onCheckedChange={(checked) => {
                              const updated = data.rounds.map(r => r.id === round.id ? {
                                ...r, monStaffIds: checked ? [...r.monStaffIds, s.id] : r.monStaffIds.filter(id => id !== s.id)
                              } : r);
                              roundMutation.mutate(updated);
                            }}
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
                            onCheckedChange={(checked) => {
                              const updated = data.rounds.map(r => r.id === round.id ? {
                                ...r, friStaffIds: checked ? [...r.friStaffIds, s.id] : r.friStaffIds.filter(id => id !== s.id)
                              } : r);
                              roundMutation.mutate(updated);
                            }}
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