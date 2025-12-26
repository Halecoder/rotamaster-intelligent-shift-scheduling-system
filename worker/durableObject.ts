import { DurableObject } from "cloudflare:workers";
import { Staff, Round, SystemConfig, WeeklySchedule, DaySchedule } from '@shared/types';
import { MOCK_STAFF, MOCK_ROUNDS, MOCK_CONFIG } from '@shared/mock-data';
export class GlobalDurableObject extends DurableObject {
  private async getStaff(): Promise<Staff[]> {
    return (await this.ctx.storage.get<Staff[]>("staff")) || MOCK_STAFF;
  }
  private async getRounds(): Promise<Round[]> {
    return (await this.ctx.storage.get<Round[]>("rounds")) || MOCK_ROUNDS;
  }
  private async getConfig(): Promise<SystemConfig> {
    return (await this.ctx.storage.get<SystemConfig>("config")) || MOCK_CONFIG;
  }
  async getData() {
    return {
      staff: await this.getStaff(),
      rounds: await this.getRounds(),
      config: await this.getConfig(),
    };
  }
  async updateStaff(staff: Staff[]): Promise<Staff[]> {
    await this.ctx.storage.put("staff", staff);
    return staff;
  }
  async updateRounds(rounds: Round[]): Promise<Round[]> {
    await this.ctx.storage.put("rounds", rounds);
    return rounds;
  }
  async updateConfig(config: SystemConfig): Promise<SystemConfig> {
    await this.ctx.storage.put("config", config);
    return config;
  }
  async getSchedule(requestedDate: string): Promise<WeeklySchedule> {
    const staff = await this.getStaff();
    const rounds = await this.getRounds();
    const config = await this.getConfig();
    const anchor = new Date(config.anchorDate);
    const target = new Date(requestedDate);
    // Calculate weeks elapsed
    const msPerWeek = 7 * 24 * 60 * 60 * 1000;
    const diff = target.getTime() - anchor.getTime();
    const weekOffset = Math.floor(diff / msPerWeek);
    // Find active round
    const rotationCount = config.rotationOrderIds.length;
    if (rotationCount === 0) throw new Error("No rounds in rotation");
    const activeRoundIdx = ((weekOffset % rotationCount) + rotationCount) % rotationCount;
    const roundId = config.rotationOrderIds[activeRoundIdx];
    const round = rounds.find(r => r.id === roundId) || rounds[0];
    // Identify start of target week (Monday)
    const startOfWeek = new Date(target);
    const day = startOfWeek.getDay();
    const diffToMon = day === 0 ? -6 : 1 - day; 
    startOfWeek.setDate(startOfWeek.getDate() + diffToMon);
    startOfWeek.setHours(0, 0, 0, 0);
    const getDateStr = (offset: number) => {
      const d = new Date(startOfWeek);
      d.setDate(d.getDate() + offset);
      return d.toISOString();
    };
    // Monday & Friday are defined by the Round
    const monStaff = round.monStaffIds;
    const friStaff = round.friStaffIds;
    // Wednesday is Mon + Fri
    const wedStaff = Array.from(new Set([...monStaff, ...friStaff]));
    // Tuesday & Thursday are "Everyone Else"
    const assignedIds = new Set([...monStaff, ...friStaff]);
    const restStaff = staff.filter(s => !assignedIds.has(s.id)).map(s => s.id);
    return {
      weekStartDate: startOfWeek.toISOString(),
      roundName: round.name,
      days: {
        monday: { date: getDateStr(0), staffIds: monStaff },
        tuesday: { date: getDateStr(1), staffIds: restStaff },
        wednesday: { date: getDateStr(2), staffIds: wedStaff },
        thursday: { date: getDateStr(3), staffIds: restStaff },
        friday: { date: getDateStr(4), staffIds: friStaff },
      }
    };
  }
}