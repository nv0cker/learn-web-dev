const today = new Date(2026, 11, 5);
const state = {
  currentYear: today.getFullYear(),
  currentMonth: today.getMonth(),
  selectedDay: today,
  selectedTime: null,
};
const times = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];
const longDate = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" });

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
}

function renderCalendar() {
  const { currentYear, currentMonth, selectedDay } = state;
  const days = buildCalendarGrid(currentYear, currentMonth);
  document.querySelector("#month").textContent =
    capitalize(monthFormat.format(new Date(currentYear, currentMonth, 1)));

  const grid = document.querySelector("#days");
  grid.innerHTML = days.map(day => {
    if (!day) return '<span aria-hidden="true"></span>';
    const date = new Date(currentYear, currentMonth, day);
    const selected = date.getTime() === selectedDay.getTime();
    return `<button type="button" data-day="${day}" aria-pressed="${selected}" ${date < today ? "disabled" : ""}>${day}</button>`;
  }).join("");
  grid.querySelectorAll("button:enabled").forEach(button => button.addEventListener("click", event => {
    const day = Number(event.currentTarget.dataset.day);
    state.selectedDay = new Date(state.currentYear, state.currentMonth, day);
    state.selectedTime = null;
    render();
  }));
}

function renderTimeSlots() {
  const day = state.selectedDay.getDate();
  const grid = document.querySelector("#slots");
  if (day === 6 && state.selectedDay.getMonth() === 11 && state.selectedDay.getFullYear() === 2026) {
    grid.innerHTML = '<p class="calendar-status">Все слоты заняты. Выберите другой день.</p>';
    return;
  }
  grid.innerHTML = times.map((time, index) => {
    const available = day % 2 ? index !== 2 && index !== 4 : index !== 0 && index !== 3;
    return `<button type="button" data-time="${time}" aria-pressed="${time === state.selectedTime}" ${available ? "" : "disabled"}>${time}</button>`;
  }).join("");
  grid.querySelectorAll("button:enabled").forEach(button => button.addEventListener("click", event => {
    state.selectedTime = event.currentTarget.dataset.time;
    renderTimeSlots();
    updateBottomBar();
  }));
}

function updateBottomBar() {
  const summary = capitalize(longDate.format(state.selectedDay));
  document.querySelector("#summary").textContent =
    state.selectedTime ? `${summary} · ${state.selectedTime}` : summary;
  document.querySelector("#next").disabled = !state.selectedTime;
  document.querySelector("#result").hidden = true;
}

function render() {
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  for (const [id, direction] of [["#previous", -1], ["#next-month", 1]]) {
    document.querySelector(id).addEventListener("click", () => {
      const month = new Date(state.currentYear, state.currentMonth + direction, 1);
      state.currentYear = month.getFullYear();
      state.currentMonth = month.getMonth();
      renderCalendar();
    });
  }
}

function init() {
  setupMonthNavigation();
  render();
  document.querySelector("#next").addEventListener("click", () => {
    const result = document.querySelector("#result");
    result.textContent = `Выбрано: ${document.querySelector("#summary").textContent}`;
    result.hidden = false;
  });
  document.querySelector("#back").addEventListener("click", () => {
    state.currentMonth = today.getMonth();
    state.currentYear = today.getFullYear();
    state.selectedDay = today;
    state.selectedTime = null;
    render();
  });
}

document.addEventListener("DOMContentLoaded", init);
