import { Outlet } from 'react-router'
import { Header } from '../components/shared/Header.tsx'

export function AppShell() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-page-width flex-col px-gutter-md py-gutter-md md:px-page-margin md:py-gutter-lg">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
