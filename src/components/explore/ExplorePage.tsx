import exercise from '../../assets/explore/exercise.png'
import habitForming from '../../assets/explore/habit-forming.png'
import mindfulness from '../../assets/explore/mindfulness.png'
import nutrition from '../../assets/explore/nutrition.png'
import reduceScreentime from '../../assets/explore/reduce-screentime.png'
import sleep from '../../assets/explore/sleep.png'

const transition =
  'transition-colors duration-state-change ease-state-change motion-reduce:transition-none'

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'

const topicClass = [
  'group flex h-full cursor-pointer flex-col items-center justify-between gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md text-center',
  'hover:border-light-outline hover:bg-light-surface-container',
  'md:gap-gutter-md md:p-gutter-lg',
  focus,
  transition,
].join(' ')

const topics = [
  { name: 'Sleep', alt: 'Illustration of a sleeping fox', src: sleep },
  { name: 'Exercise', alt: 'Illustration of a running badger', src: exercise },
  { name: 'Nutrition', alt: 'Illustration of a rabbit eating', src: nutrition },
  {
    name: 'Reduce Screentime',
    alt: 'Illustration of a rabbit reading',
    src: reduceScreentime,
  },
  {
    name: 'Mindfulness',
    alt: 'Illustration of a meditating sheep',
    src: mindfulness,
  },
  {
    name: 'Habit Forming',
    alt: 'Illustration of daily routine objects',
    src: habitForming,
  },
] as const

export function ExplorePage() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex w-full flex-1 flex-col justify-center gap-gutter-xl py-gutter-xl md:items-center md:gap-section md:py-section">
        <h1 className="w-full text-center font-display text-display-lg-mobile text-balance text-light-on-surface md:text-display-lg">
          What shall we work on?
        </h1>
        <section aria-label="Wellbeing topics" className="w-full">
          <div className="grid grid-cols-2 items-stretch gap-gutter-md md:gap-gutter-xl lg:grid-cols-3">
            {topics.map((topic) => (
              <button key={topic.name} type="button" className={topicClass}>
                <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded">
                  <img
                    src={topic.src}
                    alt={topic.alt}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <span className="font-title text-title-md text-light-on-surface md:text-title-lg">
                  {topic.name}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
      <footer className="py-gutter-sm text-center">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          Mellune Wellbeing · Explore Topics
        </p>
      </footer>
    </div>
  )
}
