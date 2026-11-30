import { useEffect, useState } from "react";
import { fetchToday, fetchSlots } from "./api.js";
import { dateTitle, sameDate } from "./date.js";
import { BookingPage, BottomBar, Calendar, TimeSlots } from "./BookingParts.jsx";

export default function App() {
  const [today, setToday] = useState(null);
  const [shownMonth, setShownMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [startupError, setStartupError] = useState("");
  const [slotsResponse, setSlotsResponse] = useState(null);
  const [result, setResult] = useState("");

  useEffect(() => {
    let current = true;
    fetchToday().then(date => {
      if (!current) return;
      setToday(date);
      setShownMonth(date);
      setSelectedDay(date);
    }).catch(() => {
      if (current) setStartupError("Не удалось загрузить календарь. Обновите страницу.");
    });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    if (!selectedDay) return;
    let current = true;
    fetchSlots(selectedDay).then(response => {
      if (current && sameDate(response.date, selectedDay)) {
        setSlotsResponse({ date: selectedDay, slots: response.slots, error: "" });
      }
    }).catch(() => {
      if (current) {
        setSlotsResponse({
          date: selectedDay,
          slots: [],
          error: "Не удалось загрузить время. Выберите день ещё раз.",
        });
      }
    });
    return () => { current = false; };
  }, [selectedDay]);

  function selectDay(date) {
    setSelectedDay({ ...date });
    setSelectedTime(null);
    setSlotsResponse(null);
    setResult("");
  }

  function moveMonth(direction) {
    const next = new Date(shownMonth.year, shownMonth.month + direction, 1);
    setShownMonth({ month: next.getMonth(), year: next.getFullYear() });
  }

  function reset() {
    setShownMonth(today);
    selectDay(today);
  }

  if (!today) {
    return <BookingPage><p role={startupError ? "alert" : "status"}>{startupError || "Загрузка…"}</p></BookingPage>;
  }

  return (
    <BookingPage>
      <div className="booking-grid">
        <Calendar month={shownMonth.month} year={shownMonth.year} today={today} selectedDay={selectedDay}
          onChoose={selectDay} onMove={moveMonth} />
        <TimeSlots slots={slotsResponse?.slots ?? []} selectedTime={selectedTime} loading={!slotsResponse}
          error={slotsResponse?.error ?? ""} onChoose={time => {
            setSelectedTime(time);
            setResult("");
          }} />
      </div>
      <BottomBar day={selectedDay} time={selectedTime} onBack={reset} result={result}
        onNext={() => setResult("Выбрано: " + dateTitle(selectedDay) + " · " + selectedTime)} />
    </BookingPage>
  );
}
