export type StreamSlot = {
  date: string;
  time: string;
  note?: string;
};

// 出典: https://www.showroom-live.com/api/room/next_live?room_id=347571
// 2026-12-07 確認: {"epoch":1796646600,"text":"12/07 21:30"}（JST 21:30）。終了時刻・タイトルは未確認のため記載なし。
export const streamSchedule: StreamSlot[] = [
  { date: "2026-12-07", time: "21:30" }
];

export type SpecialStream = {
  date: string;
  time: string;
  title: string;
  note: string;
};

export const specialStream: SpecialStream | null = null;
