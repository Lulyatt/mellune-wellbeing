import type { RouteObject } from 'react-router'
import { AppShell } from './AppShell.tsx'
import { paths } from './paths.ts'
import { ExplorePage } from '../components/explore/ExplorePage.tsx'
import { HomePage } from '../components/home/HomePage.tsx'
import { JournalPage } from '../components/journal/JournalPage.tsx'

function EmptyPage() {
  return null
}

export const routes: RouteObject[] = [
  {
    path: paths.home,
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: paths.explore.slice(1), element: <ExplorePage /> },
      { path: paths.progress.slice(1), element: <EmptyPage /> },
      { path: paths.journal.slice(1), element: <JournalPage /> },
      { path: '*', element: <EmptyPage /> },
    ],
  },
]
