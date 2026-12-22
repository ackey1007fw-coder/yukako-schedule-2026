export type StreamSlot = {
  date: string;
  time: string;
  note?: string;
};

// 出典: https://www.showroom-live.com/api/room/next_live?room_id=347571
// 2026-12-22 確認: {"epoch":1798110000,"text":"12/24 20:00"}（JST）
export const streamSchedule: StreamSlot[] = [
  { date: "2026-12-24", time: "20:00" }
];

export type SpecialStream = {
  date: string;
  time: string;
  title: string;
  note: string;
};

export const specialStream: SpecialStream | null = null;
