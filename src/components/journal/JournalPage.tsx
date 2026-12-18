import { useState } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import { formatJournalDateHeading, formatJournalWeekday } from './journalDate.ts'
import {
  changeJournalNotes,
  initialJournalEntry,
  markJournalEntrySaved,
} from './journalEntry.ts'

const transition =
  'transition-colors duration-state-change ease-state-change motion-reduce:transition-none'

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'

const dayButtonClass = [
  'inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant',
  'hover:bg-light-surface-container hover:text-light-on-surface',
  focus,
  transition,
].join(' ')

export function JournalPage() {
  const [entry, setEntry] = useState(initialJournalEntry)
  const [{ weekday, dateHeading }] = useState(() => {
    const today = new Date()
    return {
      weekday: formatJournalWeekday(today),
      dateHeading: formatJournalDateHeading(today),
    }
  })

  return (
    <div className="flex w-full flex-col py-gutter-xl">
      <div className="mb-gutter-md flex items-center justify-between">
        <Link
          to={paths.home}
          className={`inline-flex items-center gap-gutter-xs rounded-full px-gutter-sm py-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface ${focus} ${transition}`}
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            arrow_back
          </span>
          Back to Home
        </Link>
        <div className="flex items-center gap-gutter-xs">
          <button type="button" aria-label="Previous day" className={dayButtonClass}>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              chevron_left
            </span>
          </button>
          <button type="button" aria-label="Next day" className={dayButtonClass}>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </button>
        </div>
      </div>

      <section
        aria-label="Open journal"
        className="relative mt-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-high p-gutter-sm"
      >
        <JournalMouse />
        <JournalRibbon />
        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low md:grid-cols-2">
          <article
            aria-label="Daily check-in summary"
            className="flex flex-col justify-between border-b border-light-outline-variant bg-light-surface-container-low p-gutter-xl md:border-r md:border-b-0 md:p-section"
          >
            <div className="flex flex-col gap-gutter-xl">
              <header className="border-b border-light-outline-variant pb-gutter-lg">
                <p className="mb-gutter-xs font-label text-label-lg text-light-primary">
                  {weekday}
                </p>
                <h1 className="font-headline text-headline-lg text-balance text-light-on-surface">
                  {dateHeading}
                </h1>
              </header>
              <div className="flex flex-col gap-gutter-lg">
                <CheckInLabel icon="bedtime" iconClass="text-leaf-green">
                  Sleep Score
                </CheckInLabel>
                <CheckInLabel icon="wb_sunny" iconClass="text-coral">
                  Mood
                </CheckInLabel>
                <CheckInLabel icon="eco" iconClass="text-light-secondary">
                  Achievements
                </CheckInLabel>
              </div>
            </div>
            <footer className="pt-gutter-lg">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Daily Check-in
              </span>
            </footer>
          </article>

          <article
            aria-label="Daily journal notes"
            className="flex flex-col justify-between bg-light-surface-container-low p-gutter-xl md:p-section"
          >
            <div className="flex flex-1 flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
                <div>
                  <p className="mb-gutter-xs font-label text-label-lg text-light-on-surface-variant">
                    Reflections & Notes
                  </p>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Today's Journal
                  </h2>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full bg-light-secondary-container px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-secondary-container">
                  {entry.status}
                </span>
              </header>
              <label htmlFor="journal-notes" className="sr-only">
                Write notes about your day
              </label>
              <textarea
                id="journal-notes"
                rows={14}
                value={entry.notes}
                onChange={(event) => {
                  setEntry(changeJournalNotes(event.target.value))
                }}
                className={`w-full flex-1 resize-none border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface ${focus}`}
              />
            </div>
            <footer className="flex items-center justify-end border-t border-light-outline-variant pt-gutter-lg">
              <button
                type="button"
                onClick={() => {
                  setEntry((current) => markJournalEntrySaved(current))
                }}
                className={`inline-flex items-center justify-center rounded-full bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary hover:bg-coral hover:text-on-coral ${focus} ${transition}`}
              >
                Save Entry
              </button>
            </footer>
          </article>
        </div>
      </section>

      <footer className="py-gutter-sm text-center">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          Mellune Wellbeing · Personal Journal
        </p>
      </footer>
    </div>
  )
}

function CheckInLabel({
  icon,
  iconClass,
  children,
}: {
  icon: string
  iconClass: string
  children: string
}) {
  return (
    <div className="rounded border border-light-outline-variant bg-light-surface p-gutter-md">
      <div className="flex items-center gap-gutter-sm">
        <span
          className={`material-symbols-outlined text-title-lg ${iconClass}`}
          aria-hidden="true"
        >
          {icon}
        </span>
        <span className="font-title text-title-md text-light-on-surface">
          {children}
        </span>
      </div>
    </div>
  )
}

function JournalMouse() {
  return (
    <div
      className="pointer-events-none absolute -top-11 right-36 z-20 hidden select-none md:block"
      aria-hidden="true"
    >
      <svg width="88" height="62" viewBox="0 0 88 62" fill="none">
        <path
          d="M68 46C78 46 84 39 81 32C79 27 74 27 72 30"
          stroke="#E97870"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="23" cy="18" r="13" fill="#89726F" />
        <circle cx="23" cy="18" r="7.5" fill="#FFDAD6" />
        <circle cx="65" cy="18" r="13" fill="#89726F" />
        <circle cx="65" cy="18" r="7.5" fill="#FFDAD6" />
        <path
          d="M22 48C22 39.1634 29.1634 32 38 32H50C58.8366 32 66 39.1634 66 48V50H22V48Z"
          fill="#68A878"
        />
        <rect x="21" y="13" width="46" height="34" rx="17" fill="#89726F" />
        <ellipse cx="44" cy="36" rx="13" ry="9" fill="#F7F2E9" />
        <circle cx="34" cy="27" r="2.4" fill="#343D38" />
        <circle cx="54" cy="27" r="2.4" fill="#343D38" />
        <ellipse cx="44" cy="33.5" rx="3.2" ry="2.3" fill="#E97870" />
        <line
          x1="27"
          y1="33"
          x2="18"
          y2="31.5"
          stroke="#343D38"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <line
          x1="27"
          y1="36.5"
          x2="18"
          y2="37.5"
          stroke="#343D38"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <line
          x1="61"
          y1="33"
          x2="70"
          y2="31.5"
          stroke="#343D38"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <line
          x1="61"
          y1="36.5"
          x2="70"
          y2="37.5"
          stroke="#343D38"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <path
          d="M41.5 38.5C43 40 45 40 46.5 38.5"
          stroke="#343D38"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse cx="30" cy="51" rx="5.5" ry="4" fill="#FFDAD6" />
        <ellipse cx="58" cy="51" rx="5.5" ry="4" fill="#FFDAD6" />
      </svg>
    </div>
  )
}

function JournalRibbon() {
  return (
    <div
      className="pointer-events-none absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      aria-hidden="true"
    >
      <svg width="20" height="38" viewBox="0 0 20 38" fill="none">
        <path d="M2 0H18V36L10 29L2 36V0Z" fill="#E97870" />
      </svg>
    </div>
  )
}
