export type CheckInState = {
  open: boolean
  text: string
}

export type CheckInToggle = {
  checkIn: CheckInState
  focusField: boolean
}

export const initialCheckIn: CheckInState = {
  open: false,
  text: '',
}

export function changeCheckInText(
  checkIn: CheckInState,
  text: string,
): CheckInState {
  return { open: checkIn.open, text }
}

export function toggleCheckIn(checkIn: CheckInState): CheckInToggle {
  const open = !checkIn.open
  return {
    checkIn: { open, text: checkIn.text },
    focusField: open,
  }
}

export function closeCheckIn(checkIn: CheckInState): CheckInState {
  return { open: false, text: checkIn.text }
}

export function saveCheckIn(checkIn: CheckInState): CheckInState {
  return { open: false, text: checkIn.text }
}

export function focusCheckInField(
  field: { focus(): void } | null,
  focusField: boolean,
): void {
  if (focusField) {
    field?.focus()
  }
}
