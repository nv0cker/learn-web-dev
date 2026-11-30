export const database = {
  today: { day: 5, month: 11, year: 2026 },
  slotsByDate: { "2026-11-6": [] },
  slotsEvenDay: [
    { time: "10:00", available: false },
    { time: "11:30", available: true },
    { time: "13:00", available: true },
    { time: "15:00", available: false },
    { time: "16:30", available: true },
    { time: "18:00", available: true },
  ],
  slotsOddDay: [
    { time: "10:00", available: true },
    { time: "11:30", available: true },
    { time: "13:00", available: false },
    { time: "15:00", available: true },
    { time: "16:30", available: false },
    { time: "18:00", available: true },
  ],
};
