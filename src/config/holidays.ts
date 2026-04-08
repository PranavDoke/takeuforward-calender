const FIXED_HOLIDAYS_BY_MONTH: Record<number, number[]> = {
  0: [1, 26],
  1: [14],
  2: [8],
  6: [4],
  9: [2],
  11: [25, 31],
};

export function getHolidayDaysForMonth(month: number): number[] {
  return FIXED_HOLIDAYS_BY_MONTH[month] ?? [];
}
