import { NotesState } from "@/types/calendar";

import styles from "./NotesPanel.module.css";

type NotesPanelProps = {
  notes: NotesState;
  selectedSummary: string;
  onMonthNoteChange: (value: string) => void;
  onRangeNoteChange: (value: string) => void;
  onClearSelection: () => void;
};

export function NotesPanel({
  notes,
  selectedSummary,
  onMonthNoteChange,
  onRangeNoteChange,
  onClearSelection,
}: NotesPanelProps) {
  function handleClear() {
    const ok = window.confirm("Clear selected date range?");
    if (ok) {
      onClearSelection();
    }
  }

  return (
    <aside className={styles.notesPanel} aria-label="Notes section">
      <h3>Notes</h3>
      <textarea
        value={notes.monthNote}
        onChange={(event) => onMonthNoteChange(event.target.value)}
        placeholder="Monthly memo..."
        className={styles.noteInput}
        maxLength={500}
        aria-label="Monthly notes"
      />
      <p className={styles.counter}>{notes.monthNote.length}/500</p>

      <h4>Selected Range</h4>
      <p className={styles.rangeSummary}>{selectedSummary}</p>
      <textarea
        value={notes.rangeNote}
        onChange={(event) => onRangeNoteChange(event.target.value)}
        placeholder="Add notes for selected dates..."
        className={`${styles.noteInput} ${styles.small}`}
        maxLength={300}
        aria-label="Notes for selected date range"
      />
      <p className={styles.counter}>{notes.rangeNote.length}/300</p>

      <button type="button" onClick={handleClear} className={styles.clearBtn}>
        Clear Selection
      </button>
    </aside>
  );
}
