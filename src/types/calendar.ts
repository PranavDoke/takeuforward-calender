export type DayCell = {
  date: Date;
  inCurrentMonth: boolean;
};

export type NotesState = {
  monthNote: string;
  rangeNote: string;
};

export type CalendarStorageV2 = {
  version: 2;
  viewDate: string;
  startDate: string | null;
  endDate: string | null;
  notes: NotesState;
};
