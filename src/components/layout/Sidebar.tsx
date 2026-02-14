import { Link, useRouterState } from '@tanstack/react-router'
import {
  ChevronDown,
  ChevronLeft,
  Sun,
  Moon,
  Monitor,
  Maximize,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { useSidebarStore } from '@/store'
import { useTheme, useFullscreen } from '@/hooks'
import { cn } from '@/lib/utils'
import { menuConfig } from '@/config/menu'

export function Sidebar() {
  const { isOpen, close } = useSidebarStore()
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname
  const { theme, setTheme } = useTheme()
  const { toggle: toggleFullscreen } = useFullscreen()

  const toggleMenu = (id: string) => {
    setExpandedMenus((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/'
    return currentPath.startsWith(path)
  }

  const cycleTheme = () => {
    const themes: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system']
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun size={18} />
      case 'dark':
        return <Moon size={18} />
      default:
        return <Monitor size={18} />
    }
  }

  if (!isOpen) return null

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-14 items-center border-b border-sidebar-border px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">D</span>
          </div>
          <span className="text-lg font-semibold text-sidebar-foreground">Drawer Dash</span>
        </Link>
      </div>

      {/* 菜单区域 */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {menuConfig.map((item) => (
            <li key={item.id}>
              {item.children ? (
                // 有子菜单
                <div>
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon size={20} />
                      {item.label}
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        'transition-transform',
                        expandedMenus.includes(item.id) && 'rotate-180'
                      )}
                    />
                  </button>
                  {expandedMenus.includes(item.id) && (
                    <ul className="ml-6 mt-1 space-y-1 border-l border-sidebar-border pl-3">
                      {item.children.map((child) => (
                        <li key={child.path}>
                          <Link
                            to={child.path}
                            className={cn(
                              'block rounded-md px-3 py-2 text-sm transition-colors',
                              isActive(child.path)
                                ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                            )}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                // 无子菜单
                <Link
                  to={item.path!}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive(item.path!)
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  <item.icon size={20} />
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* 底部功能区 */}
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-sidebar-foreground/70">
            <User size={16} />
            <span>Admin</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleFullscreen}
              className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              title="全屏"
            >
              <Maximize size={16} />
            </button>
            <button
              onClick={cycleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              title={`当前: ${theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '跟随系统'}`}
            >
              {getThemeIcon()}
            </button>
            <button
              onClick={close}
              className="flex h-8 w-8 items-center justify-center rounded-md text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              title="收起侧边栏"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
