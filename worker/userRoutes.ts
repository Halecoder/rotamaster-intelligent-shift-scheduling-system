import { Hono } from "hono";
import { Env } from './core-utils';
import { ApiResponse, Staff, Round, SystemConfig } from '@shared/types';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/data', async (c) => {
    const stub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    const data = await stub.getData();
    return c.json({ success: true, data } satisfies ApiResponse);
  });
  app.get('/api/schedule', async (c) => {
    const date = c.req.query('date') || new Date().toISOString();
    const stub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    try {
      const data = await stub.getSchedule(date);
      return c.json({ success: true, data } satisfies ApiResponse);
    } catch (e: any) {
      return c.json({ success: false, error: e.message }, 400);
    }
  });
  app.post('/api/staff', async (c) => {
    const body = await c.req.json() as Staff[];
    const stub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    const data = await stub.updateStaff(body);
    return c.json({ success: true, data } satisfies ApiResponse);
  });
  app.post('/api/rounds', async (c) => {
    const body = await c.req.json() as Round[];
    const stub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    const data = await stub.updateRounds(body);
    return c.json({ success: true, data } satisfies ApiResponse);
  });
  app.put('/api/config', async (c) => {
    const body = await c.req.json() as SystemConfig;
    const stub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    const data = await stub.updateConfig(body);
    return c.json({ success: true, data } satisfies ApiResponse);
  });
}