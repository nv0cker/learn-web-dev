import { useState } from "react";
import { initialDate, daysSlots, dateTitle } from "./date.js";
import { BookingPage, BottomBar, Calendar, TimeSlots } from "./BookingParts.jsx";

export default function App() {
  const [currentYear, setCurrentYear] = useState(initialDate.year);
  const [currentMonth, setCurrentMonth] = useState(initialDate.month);
  const [selectedDay, setSelectedDay] = useState(initialDate);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => daysSlots(initialDate));
  const [result, setResult] = useState("");

  function selectDay(date) {
    setSelectedDay(date);
    setSelectedTime(null);
    setSlots(daysSlots(date));
    setResult("");
  }

  function moveMonth(direction) {
    const next = new Date(currentYear, currentMonth + direction, 1);
    setCurrentYear(next.getFullYear());
    setCurrentMonth(next.getMonth());
  }

  function reset() {
    setCurrentMonth(initialDate.month);
    setCurrentYear(initialDate.year);
    selectDay(initialDate);
  }

  return (
    <BookingPage>
      <div className="booking-grid">
        <Calendar month={currentMonth} year={currentYear} today={initialDate} selectedDay={selectedDay}
          onChoose={selectDay} onMove={moveMonth} />
        <TimeSlots slots={slots} selectedTime={selectedTime} onChoose={time => {
          setSelectedTime(time);
          setResult("");
        }} />
      </div>
      <BottomBar day={selectedDay} time={selectedTime} onBack={reset} result={result}
        onNext={() => setResult("Выбрано: " + dateTitle(selectedDay) + " · " + selectedTime)} />
    </BookingPage>
  );
}
