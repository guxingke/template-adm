import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { useEffect, useRef } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { SidebarHint } from '@/components/layout/SidebarHint'
import { CommandPalette } from '@/components/CommandPalette'
import { ActionPalette } from '@/components/ActionPalette'
import { useSidebarStore, useCommandPaletteStore, useActionPaletteStore } from '@/store'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  const { isOpen, toggle: toggleSidebar } = useSidebarStore()
  const { toggle: togglePalette } = useCommandPaletteStore()
  const { toggle: toggleAction } = useActionPaletteStore()
  const lastShiftRef = useRef(0)

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.metaKey && e.key === 'e') {
        e.preventDefault()
        toggleSidebar()
      } else if (e.metaKey && e.key === 'p') {
        e.preventDefault()
        toggleAction()
      }
    }

    const handleKeyup = (e: KeyboardEvent) => {
      if (e.key === 'Shift') {
        const now = Date.now()
        if (now - lastShiftRef.current < 300) {
          togglePalette()
          lastShiftRef.current = 0
        } else {
          lastShiftRef.current = now
        }
      } else {
        lastShiftRef.current = 0
      }
    }

    window.addEventListener('keydown', handleKeydown)
    window.addEventListener('keyup', handleKeyup)
    return () => {
      window.removeEventListener('keydown', handleKeydown)
      window.removeEventListener('keyup', handleKeyup)
    }
  }, [toggleSidebar, togglePalette, toggleAction])

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-background">
        <div className="h-full p-6">
          <Outlet />
        </div>
        {!isOpen && <SidebarHint />}
      </main>
      <CommandPalette />
      <ActionPalette />
      {import.meta.env.DEV && <TanStackRouterDevtools position="bottom-right" />}
    </div>
  )
}
