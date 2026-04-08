"use client";

import { CalendarGrid } from "@/components/CalendarGrid";
import { HeroPanel } from "@/components/HeroPanel";
import { NotesPanel } from "@/components/NotesPanel";
import { useCalendarState } from "@/hooks/useCalendarState";

export default function Home() {
  const {
    viewDate,
    startDate,
    endDate,
    notes,
    selectedSummary,
    moveMonth,
    jumpToToday,
    clearRange,
    selectDay,
    updateMonthNote,
    updateRangeNote,
  } = useCalendarState();

  const monthName = viewDate.toLocaleDateString("en-US", { month: "long" });

  return (
    <main className="page-shell">
      <section className="calendar-sheet">
        <HeroPanel year={viewDate.getFullYear()} monthName={monthName} />

        <div className="calendar-body">
          <NotesPanel
            notes={notes}
            selectedSummary={selectedSummary}
            onMonthNoteChange={updateMonthNote}
            onRangeNoteChange={updateRangeNote}
            onClearSelection={clearRange}
          />

          <CalendarGrid
            viewDate={viewDate}
            startDate={startDate}
            endDate={endDate}
            onSelectDay={selectDay}
            onMoveMonth={moveMonth}
            onJumpToToday={jumpToToday}
          />
        </div>
      </section>
    </main>
  );
}
