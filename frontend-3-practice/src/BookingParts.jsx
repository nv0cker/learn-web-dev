import { asDate, buildCalendarGrid, dateTitle, monthTitle, sameDate, weekdays } from "./date.js";

export function BookingPage({ children }) {
  return (
    <>
      <header className="topbar"><strong>КОНТУР</strong><span>Барбершоп в Ярославле</span><span>Онлайн-запись</span></header>
      <main>
        <nav className="steps" aria-label="Этапы записи">Мастер / Услуга / <strong>Дата и время</strong> / Контакты / Подтверждение</nav>
        <strong className="step-number">Шаг 3 из 5</strong>
        <h1>Выберите дату и время</h1>
        <p className="service-note">Мужская стрижка · Артём Соколов</p>
        {children}
      </main>
      <footer><strong>КОНТУР</strong> · Ярославль · ежедневно с 10:00 до 20:00</footer>
    </>
  );
}

export function Calendar({ month, year, today, selectedDay, onChoose, onMove }) {
  return (
    <section className="card" aria-labelledby="month">
      <div className="card-heading">
        <h2 id="month">{monthTitle(month, year)}</h2>
        <div className="month-controls">
          <button type="button" aria-label="Предыдущий месяц" onClick={() => onMove(-1)}>‹</button>
          <button type="button" aria-label="Следующий месяц" onClick={() => onMove(1)}>›</button>
        </div>
      </div>
      <div className="day-grid week" aria-hidden="true">
        {weekdays.map(day => <span key={day}>{day}</span>)}
      </div>
      <div className="day-grid">
        {buildCalendarGrid(year, month).map((day, index) => {
          if (!day) return <span aria-hidden="true" key={index} />;
          const date = { day, month, year };
          return <button type="button" key={index} disabled={asDate(date) < asDate(today)}
            aria-pressed={sameDate(date, selectedDay)} onClick={() => onChoose(date)}>{day}</button>;
        })}
      </div>
    </section>
  );
}

export function TimeSlots({ slots, selectedTime, onChoose, loading = false, error = "" }) {
  return (
    <section className="card" aria-labelledby="slots-title">
      <h2 id="slots-title">Свободное время</h2>
      <div className="slot-grid" aria-live="polite">
        {loading && <p className="calendar-status">Загрузка слотов…</p>}
        {error && <p className="calendar-status error" role="alert">{error}</p>}
        {!loading && !error && !slots.length && <p className="calendar-status">Все слоты заняты. Выберите другой день.</p>}
        {!loading && !error && slots.map(({ time, available }) =>
          <button type="button" key={time} disabled={!available} aria-pressed={selectedTime === time}
            onClick={() => onChoose(time)}>{time}</button>
        )}
      </div>
    </section>
  );
}

export function BottomBar({ day, time, onBack, onNext, result }) {
  return (
    <>
      <section className="summary" aria-label="Выбранное время">
        <button type="button" onClick={onBack}>Назад</button>
        <strong aria-live="polite">{dateTitle(day)}{time && " · " + time}</strong>
        <button type="button" className="primary" disabled={!time} onClick={onNext}>Далее</button>
      </section>
      {result && <p aria-live="polite">{result}</p>}
    </>
  );
}
