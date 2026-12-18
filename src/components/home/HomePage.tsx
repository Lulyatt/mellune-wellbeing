import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths.ts'
import {
  changeCheckInText,
  closeCheckIn,
  focusCheckInField,
  initialCheckIn,
  saveCheckIn,
  toggleCheckIn,
} from './checkIn.ts'
import { formatHomeDate } from './homeDate.ts'

const transition =
  'transition-colors duration-state-change ease-state-change motion-reduce:transition-none'

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'

const shortcutClass = [
  'group flex h-full w-full cursor-pointer flex-col items-center justify-center gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md text-center no-underline',
  'hover:border-light-outline hover:bg-light-surface-container',
  'md:gap-gutter-md md:px-gutter-lg md:py-gutter-lg',
  focus,
  transition,
].join(' ')

const shortcutLabelClass =
  'font-title text-title-md text-light-on-surface'

export function HomePage() {
  const [checkIn, setCheckIn] = useState(initialCheckIn)
  const [footerDate] = useState(() => formatHomeDate(new Date()))
  const fieldRef = useRef<HTMLTextAreaElement>(null)
  const pendingFocus = useRef(false)

  useEffect(() => {
    const shouldFocus = pendingFocus.current
    pendingFocus.current = false
    focusCheckInField(fieldRef.current, shouldFocus)
  }, [checkIn.open])

  function onCheckIn() {
    const next = toggleCheckIn(checkIn)
    pendingFocus.current = next.focusField
    setCheckIn(next.checkIn)
  }

  function hideComposer(hide: typeof closeCheckIn) {
    pendingFocus.current = false
    setCheckIn((current) => hide(current))
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-gutter-xl py-gutter-xl md:gap-section-lg md:py-section-lg">
        <section
          aria-label="Daily check-in"
          className="flex w-full max-w-3xl flex-col items-center gap-gutter-md text-center md:gap-gutter-xl"
        >
          <div className="flex flex-col items-center justify-center gap-gutter-xl md:flex-row">
            <Fox />
            <button
              type="button"
              aria-expanded={checkIn.open}
              aria-controls="checkin-composer"
              onClick={onCheckIn}
              className={`group rounded-lg px-gutter-md py-gutter-sm text-center hover:bg-light-surface-container-low md:-mx-gutter-md md:text-left ${focus} ${transition}`}
            >
              <h1 className="font-display text-display-lg-mobile text-balance text-light-on-surface md:text-display-lg">
                Hi, how are you{' '}
                <span className="relative inline-block">
                  feeling
                  <span
                    className="absolute left-0 right-0 -bottom-1 h-1 rounded-full bg-coral transition-transform duration-state-change ease-state-change group-hover:scale-x-105 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>{' '}
                today?
              </h1>
              <span
                className={`mt-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant group-hover:text-light-primary ${transition}`}
              >
                Check In
                <span
                  className="material-symbols-outlined text-title-md text-coral transition-transform duration-state-change ease-state-change group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </span>
            </button>
          </div>

          <div
            id="checkin-composer"
            hidden={!checkIn.open}
            className="w-full max-w-xl rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md text-left md:p-gutter-lg"
          >
            <label htmlFor="checkin-note" className="sr-only">
              How are you feeling today?
            </label>
            <textarea
              id="checkin-note"
              ref={fieldRef}
              rows={3}
              value={checkIn.text}
              onChange={(event) => {
                const text = event.target.value
                setCheckIn((current) => changeCheckInText(current, text))
              }}
              placeholder="Write a few words about your energy, mood, or whatever is on your mind..."
              className="w-full resize-none rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none md:text-body-lg"
            />
            <div className="mt-gutter-sm flex items-center justify-end gap-gutter-sm md:mt-gutter-md">
              <button
                type="button"
                onClick={() => {
                  hideComposer(closeCheckIn)
                }}
                className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container ${focus} ${transition}`}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  hideComposer(saveCheckIn)
                }}
                className={`inline-flex items-center justify-center rounded-full bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary hover:bg-coral hover:text-on-coral ${focus} ${transition}`}
              >
                Save check-in
              </button>
            </div>
          </div>
        </section>

        <section aria-label="Personal shortcuts" className="w-full max-w-3xl">
          <div className="grid grid-cols-2 items-stretch gap-gutter-md md:grid-cols-4 md:gap-gutter-lg">
            <button type="button" className={shortcutClass}>
              <GoalsIllustration />
              <span className={shortcutLabelClass}>My Goals</span>
            </button>
            <Link to={paths.journal} className={shortcutClass}>
              <JournalIllustration />
              <span className={shortcutLabelClass}>My Journal</span>
            </Link>
            <button type="button" className={shortcutClass}>
              <CalendarIllustration />
              <span className={shortcutLabelClass}>My Calendar</span>
            </button>
            <Link to={paths.progress} className={shortcutClass}>
              <ProgressIllustration />
              <span className={shortcutLabelClass}>My Progress</span>
            </Link>
          </div>
        </section>
      </div>

      <footer className="py-gutter-sm text-center">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          {footerDate}
        </p>
      </footer>
    </div>
  )
}

function Fox() {
  return (
    <div className="shrink-0 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 112 140"
        className="h-[110px] w-[88px] md:h-[140px] md:w-[112px]"
        fill="none"
      >
        <path
          d="M35 104C16 106 7 92 12 76C15 66 25 65 32 74C38 82 40 94 35 104Z"
          fill="#E97870"
        />
        <path
          d="M12 76C14 70 19 67 24 68C22 74 17 79 11 81C11 79 11 77 12 76Z"
          fill="#F7F2E9"
        />
        <rect x="46" y="106" width="9" height="22" rx="4.5" fill="#343D38" />
        <rect x="61" y="106" width="9" height="22" rx="4.5" fill="#343D38" />
        <ellipse cx="49.5" cy="128" rx="6" ry="3.5" fill="#343D38" />
        <ellipse cx="66.5" cy="128" rx="6" ry="3.5" fill="#343D38" />
        <path
          d="M38 78C38 70.268 44.268 64 52 64H64C71.732 64 78 70.268 78 78V105C78 108.314 75.314 111 72 111H44C40.686 111 38 108.314 38 105V78Z"
          fill="#68A878"
        />
        <path
          d="M40 72C33 74 30 83 33 93C34.2 96.5 38 97.5 40.5 95.5L43 82"
          fill="#68A878"
        />
        <path
          d="M76 72C83 74 86 83 83 93C81.8 96.5 78 97.5 75.5 95.5L73 82"
          fill="#68A878"
        />
        <circle cx="36" cy="94" r="4" fill="#E97870" />
        <circle cx="80" cy="94" r="4" fill="#E97870" />
        <line
          x1="58"
          y1="68"
          x2="58"
          y2="111"
          stroke="#343D38"
          strokeWidth="1.5"
          strokeOpacity="0.25"
        />
        <circle cx="58" cy="80" r="2" fill="#F7F2E9" />
        <circle cx="58" cy="92" r="2" fill="#F7F2E9" />
        <path
          d="M31 38L26 11C25.5 8.5 28.2 7 30.2 8.5L48 22L31 38Z"
          fill="#E97870"
        />
        <path d="M32 33L29.5 16L42 25L32 33Z" fill="#F7F2E9" />
        <path
          d="M85 38L90 11C90.5 8.5 87.8 7 85.8 8.5L68 22L85 38Z"
          fill="#E97870"
        />
        <path d="M84 33L86.5 16L74 25L84 33Z" fill="#F7F2E9" />
        <rect x="26" y="20" width="64" height="50" rx="25" fill="#E97870" />
        <path
          d="M27 48C27 42 36 39 45 45C50 48.5 54 53 58 53C62 53 66 48.5 71 45C80 39 89 42 89 48C89 60 75 70 58 70C41 70 27 60 27 48Z"
          fill="#F7F2E9"
        />
        <circle cx="44" cy="40" r="2.75" fill="#343D38" />
        <circle cx="72" cy="40" r="2.75" fill="#343D38" />
        <path
          d="M53.5 50.5C53.5 49.4 54.4 48.5 55.5 48.5H60.5C61.6 48.5 62.5 49.4 62.5 50.5C62.5 51.2 62.1 51.8 61.5 52.2L59 54.2C58.4 54.7 57.6 54.7 57 54.2L54.5 52.2C53.9 51.8 53.5 51.2 53.5 50.5Z"
          fill="#343D38"
        />
        <path
          d="M55 57.5C56.5 59 59.5 59 61 57.5"
          stroke="#343D38"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function GoalsIllustration() {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 md:h-11 md:w-11" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="16" fill="#FFDAD6" />
      <circle cx="22" cy="22" r="10.5" fill="#E97870" />
      <circle cx="22" cy="22" r="5" fill="#F7F2E9" />
      <path
        d="M22 22L34 10"
        stroke="#343D38"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M31 10H34V13"
        stroke="#343D38"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function JournalIllustration() {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 md:h-11 md:w-11" fill="none" aria-hidden="true">
      <rect x="10" y="7" width="24" height="30" rx="5" fill="#68A878" />
      <rect x="10" y="7" width="6" height="30" rx="3" fill="#343D38" />
      <rect x="20" y="14" width="9" height="5" rx="2.5" fill="#F7F2E9" />
      <path d="M27 7V15L29.5 13L32 15V7" fill="#E97870" />
    </svg>
  )
}

function CalendarIllustration() {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 md:h-11 md:w-11" fill="none" aria-hidden="true">
      <rect
        x="8"
        y="10"
        width="28"
        height="26"
        rx="6"
        fill="#EFE8DB"
        stroke="#343D38"
        strokeWidth="2"
      />
      <path
        d="M8 16C8 12.6863 10.6863 10 14 10H30C33.3137 10 36 12.6863 36 16V18H8V16Z"
        fill="#E97870"
      />
      <line
        x1="16"
        y1="7"
        x2="16"
        y2="12"
        stroke="#343D38"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="7"
        x2="28"
        y2="12"
        stroke="#343D38"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="17" cy="24" r="2" fill="#343D38" />
      <circle cx="27" cy="24" r="2" fill="#343D38" />
      <circle cx="22" cy="30" r="2.5" fill="#68A878" />
    </svg>
  )
}

function ProgressIllustration() {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 md:h-11 md:w-11" fill="none" aria-hidden="true">
      <circle cx="22" cy="22" r="15" fill="#EFE8DB" />
      <path
        d="M22 33V16"
        stroke="#343D38"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M22 22C16 22 13 18 13 13C18 13 22 16 22 22Z" fill="#68A878" />
      <path d="M22 19C28 19 31 15 31 10C26 10 22 13 22 19Z" fill="#E97870" />
      <ellipse cx="22" cy="33" rx="7" ry="2.5" fill="#343D38" fillOpacity="0.18" />
    </svg>
  )
}
