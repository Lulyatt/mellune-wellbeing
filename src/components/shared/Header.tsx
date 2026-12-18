import { Link, NavLink } from 'react-router'
import mark from '../../assets/mark.png'
import { paths } from '../../app/paths.ts'

const destinations = [
  { label: 'Home', to: paths.home },
  { label: 'Explore', to: paths.explore },
  { label: 'Progress', to: paths.progress },
] as const

const transition =
  'transition-colors duration-state-change ease-state-change motion-reduce:transition-none'

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'

function linkClass(isActive: boolean) {
  return [
    'py-gutter-xs font-label text-label-lg rounded-sm',
    transition,
    focus,
    isActive
      ? 'relative text-light-on-surface'
      : 'text-light-on-surface-variant hover:text-light-on-surface',
  ].join(' ')
}

export function Header() {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-gutter-sm gap-y-gutter-sm md:grid-cols-3 md:gap-0 md:py-gutter-sm">
      <Link
        to={paths.home}
        className={`col-start-1 row-start-1 inline-flex items-center justify-self-start gap-gutter-sm rounded-full py-gutter-xs md:px-gutter-sm ${focus}`}
      >
        <img
          src={mark}
          alt=""
          className="h-7 w-7 shrink-0 rounded-sm object-contain mix-blend-multiply md:h-8 md:w-8"
        />
        <span className="font-title text-title-md tracking-tight text-light-on-surface md:text-title-lg">
          Mellune Wellbeing
        </span>
      </Link>
      <div className="col-start-2 row-start-1 flex items-center justify-self-end gap-gutter-xs md:col-start-3 md:gap-gutter-sm">
        <button
          type="button"
          aria-label="Settings"
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent bg-transparent text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface md:h-10 md:w-10 ${focus} ${transition}`}
        >
          <span
            className="material-symbols-outlined text-title-lg"
            aria-hidden="true"
          >
            settings
          </span>
        </button>
        <button
          type="button"
          aria-label="Open profile menu"
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant bg-light-primary-container text-light-on-primary-container hover:bg-light-surface-container ${focus} ${transition}`}
        />
      </div>
      <nav
        aria-label="Main navigation"
        className="col-span-2 row-start-2 flex items-center justify-around border-b border-light-outline-variant pb-gutter-sm md:col-span-1 md:col-start-2 md:row-start-1 md:justify-center md:gap-gutter-xl md:border-b-0 md:pb-0"
      >
        {destinations.map((destination) => (
          <NavLink
            key={destination.to}
            to={destination.to}
            end
            className={({ isActive }) => linkClass(isActive)}
          >
            {({ isActive }) => (
              <>
                {destination.label}
                {isActive ? (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-coral"
                    aria-hidden="true"
                  />
                ) : null}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
