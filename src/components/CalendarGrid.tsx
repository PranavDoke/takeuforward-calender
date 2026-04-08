import { useMemo } from "react";

import { getHolidayDaysForMonth } from "@/config/holidays";
import { getMonthGrid } from "@/lib/calendar";
import { addDays, formatDateLabel, isSameDay, isToday, isWithinRange, toDateKey } from "@/lib/dateUtils";

import styles from "./CalendarGrid.module.css";

type CalendarGridProps = {
  viewDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  onSelectDay: (date: Date) => void;
  onMoveMonth: (direction: -1 | 1) => void;
  onJumpToToday: () => void;
};

export function CalendarGrid({
  viewDate,
  startDate,
  endDate,
  onSelectDay,
  onMoveMonth,
  onJumpToToday,
}: CalendarGridProps) {
  const monthGrid = useMemo(() => getMonthGrid(viewDate), [viewDate]);
  const holidayDays = useMemo(() => getHolidayDaysForMonth(viewDate.getMonth()), [viewDate]);

  const title = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function onDayKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, date: Date) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectDay(date);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      onJumpToToday();
      return;
    }

    const moveBy: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };

    if (!(event.key in moveBy)) {
      return;
    }

    event.preventDefault();
    const targetDate = addDays(date, moveBy[event.key]);
    const target = document.querySelector<HTMLButtonElement>(`button[data-date-key=\"${toDateKey(targetDate)}\"]`);
    if (target) {
      target.focus();
    }
  }

  return (
    <section className={styles.gridPanel} aria-label="calendar grid">
      <div className={styles.monthHeader}>
        <button type="button" onClick={() => onMoveMonth(-1)} aria-label="Previous month">
          ◀
        </button>
        <h2>{title}</h2>
        <div className={styles.monthActions}>
          <button type="button" onClick={onJumpToToday} aria-label="Jump to current month" className={styles.todayBtn}>
            Today
          </button>
          <button type="button" onClick={() => onMoveMonth(1)} aria-label="Next month">
            ▶
          </button>
        </div>
      </div>

      <div className={styles.weekdayRow}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className={styles.daysGrid} role="grid" aria-label={title}>
        {monthGrid.map(({ date, inCurrentMonth }) => {
          const day = date.getDate();
          const isStart = isSameDay(startDate, date);
          const isEnd = isSameDay(endDate, date);
          const inRange = isWithinRange(date, startDate, endDate);
          const holiday = inCurrentMonth && holidayDays.includes(day);
          const today = isToday(date);

          const ariaState = [isStart ? "range start" : "", isEnd ? "range end" : "", inRange ? "within range" : ""]
            .filter(Boolean)
            .join(", ");

          return (
            <button
              key={toDateKey(date)}
              data-date-key={toDateKey(date)}
              type="button"
              onClick={() => onSelectDay(date)}
              onKeyDown={(event) => onDayKeyDown(event, date)}
              className={[
                styles.dayCell,
                inCurrentMonth ? styles.current : styles.muted,
                isStart ? styles.start : "",
                isEnd ? styles.end : "",
                inRange ? styles.between : "",
                holiday ? styles.holiday : "",
                today ? styles.today : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-label={`${formatDateLabel(date)}${ariaState ? `, ${ariaState}` : ""}`}
              role="gridcell"
            >
              {day}
            </button>
          );
        })}
      </div>
    </section>
  );
}
