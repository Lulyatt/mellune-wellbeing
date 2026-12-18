export type JournalStatus = 'Saved' | 'Editing'

export type JournalEntryState = {
  notes: string
  status: JournalStatus
}

export const initialJournalEntry: JournalEntryState = {
  notes: '',
  status: 'Saved',
}

export function changeJournalNotes(notes: string): JournalEntryState {
  return { notes, status: 'Editing' }
}

export function markJournalEntrySaved(
  entry: JournalEntryState,
): JournalEntryState {
  return { notes: entry.notes, status: 'Saved' }
}
