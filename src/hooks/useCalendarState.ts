import { useEffect, useMemo, useState } from "react";

import { normalizeDate } from "@/lib/dateUtils";
import { CalendarStorageV2, NotesState } from "@/types/calendar";

const STORAGE_KEY_V2 = "wall-calendar-state-v2";
const STORAGE_KEY_V1 = "wall-calendar-state-v1";

const DEFAULT_NOTES: NotesState = {
  monthNote: "",
  rangeNote: "",
};

type LegacyStorageV1 = {
  viewDate?: string;
  startDate?: string | null;
  endDate?: string | null;
  notes?: NotesState;
};

export function useCalendarState() {
  const [viewDate, setViewDate] = useState(() => new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<NotesState>(DEFAULT_NOTES);

  useEffect(() => {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    const raw = rawV2 ?? rawV1;

    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as CalendarStorageV2 | LegacyStorageV1;

      if ("version" in parsed && parsed.version === 2) {
        setViewDate(new Date(parsed.viewDate));
        setStartDate(parsed.startDate ? new Date(parsed.startDate) : null);
        setEndDate(parsed.endDate ? new Date(parsed.endDate) : null);
        setNotes(parsed.notes ?? DEFAULT_NOTES);
        return;
      }

      if (parsed.viewDate) {
        setViewDate(new Date(parsed.viewDate));
      }

      if (parsed.startDate) {
        setStartDate(new Date(parsed.startDate));
      }

      if (parsed.endDate) {
        setEndDate(new Date(parsed.endDate));
      }

      if (parsed.notes) {
        setNotes(parsed.notes);
      }
    } catch {
      // Ignore corrupted local storage state.
    }
  }, []);

  useEffect(() => {
    const payload: CalendarStorageV2 = {
      version: 2,
      viewDate: viewDate.toISOString(),
      startDate: startDate?.toISOString() ?? null,
      endDate: endDate?.toISOString() ?? null,
      notes,
    };

    window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(payload));
  }, [viewDate, startDate, endDate, notes]);

  const selectedSummary = useMemo(() => {
    if (!startDate) {
      return "No range selected";
    }

    if (!endDate) {
      return `${startDate.toLocaleDateString()} (pick end date)`;
    }

    return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
  }, [startDate, endDate]);

  function moveMonth(direction: -1 | 1) {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1));
  }

  function jumpToToday() {
    setViewDate(new Date());
  }

  function clearRange() {
    setStartDate(null);
    setEndDate(null);
  }

  function selectDay(date: Date) {
    if (!startDate || endDate) {
      setStartDate(date);
      setEndDate(null);
      return;
    }

    if (normalizeDate(date) < normalizeDate(startDate)) {
      setEndDate(startDate);
      setStartDate(date);
      return;
    }

    setEndDate(date);
  }

  function updateMonthNote(value: string) {
    setNotes((prev) => ({ ...prev, monthNote: value.slice(0, 500) }));
  }

  function updateRangeNote(value: string) {
    setNotes((prev) => ({ ...prev, rangeNote: value.slice(0, 300) }));
  }

  return {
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
  };
}
