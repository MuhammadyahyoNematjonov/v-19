"use client";
import { useState } from "react";

export default function Calendar() {
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(8); // 0=Jan, 8=Sep (misol uchun)

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  // haftalar shaklida bo‘lish
  const weeks: number[][] = [];
  let week: number[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) weeks.push(week);

  return (
    <div>
      <h2>
        {year} - {month + 1}
      </h2>

      {/* hafta kunlari */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 50px)",
          textAlign: "center",
        }}
      >
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} style={{ fontWeight: "bold" }}>
            {d}
          </div>
        ))}
      </div>

      {/* kunlar */}
      {weeks.map((w, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 50px)",
            textAlign: "center",
          }}
        >
          {w.map((day, idx) => {
            const date = new Date(year, month, day);
            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            const dayOfWeek = date.getDay(); // 0=Yakshanba, 1=Dushanba, ..., 6=Shanba
            const isLessonDay = dayOfWeek >= 1 && dayOfWeek <= 5; // Dushanba-Juma

            return (
              <div
                key={day}
                style={{
                  border: "1px solid black",
                  padding: "5px",
                  backgroundColor: isToday
                    ? "lightgreen"
                    : isLessonDay
                    ? "lightblue"
                    : "white",
                }}
              >
                {day}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
g