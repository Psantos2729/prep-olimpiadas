import type { ColdItem } from '@/state/progress';

export const COLD_DAYS = 2;
/** Las demostraciones que ya se enfriaron (pasaron 2 días desde que las calificaste). */
export const coldDue = (cold: ColdItem[], now = Date.now()) => cold.filter((c) => now - Date.parse(c.at) >= COLD_DAYS * 86_400_000);
