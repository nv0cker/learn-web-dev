export const initialDate = { day: 5, month: 11, year: 2026 };
export const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

export function asDate({ day = 1, month, year }) {
  return new Date(year, month, day);
}

export function dateTitle(date) {
  return capitalize(dateFormat.format(asDate(date)));
}

export function monthTitle(month, year) {
  return capitalize(monthFormat.format(new Date(year, month, 1)));
}

export function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const length = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length }, (_, i) => i + 1)];
}

export function sameDate(first, second) {
  return first.day === second.day && first.month === second.month && first.year === second.year;
}

export function daysSlots(date) {
  if (date.day === 6 && date.month === 11 && date.year === 2026) return [];
  const times = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];
  const booked = date.day % 2 ? [2, 4] : [0, 3];
  return times.map((time, index) => ({ time, available: !booked.includes(index) }));
}
