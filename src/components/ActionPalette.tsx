import { useEffect, useRef, useState } from 'react'
import { Command, Sun, Moon, Monitor, Maximize, PanelLeft } from 'lucide-react'
import { useActionPaletteStore, useSidebarStore, useThemeStore } from '@/store'
import { cn } from '@/lib/utils'

interface Action {
  id: string
  label: string
  description: string
  icon: React.ReactNode
  execute: () => void
}

export function ActionPalette() {
  const { isOpen, close } = useActionPaletteStore()
  const { toggle: toggleSidebar } = useSidebarStore()
  const { theme, setTheme } = useThemeStore()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions: Action[] = [
    {
      id: 'theme-light',
      label: '切换到浅色主题',
      description: '主题',
      icon: <Sun size={16} />,
      execute: () => setTheme('light'),
    },
    {
      id: 'theme-dark',
      label: '切换到深色主题',
      description: '主题',
      icon: <Moon size={16} />,
      execute: () => setTheme('dark'),
    },
    {
      id: 'theme-system',
      label: '跟随系统主题',
      description: '主题',
      icon: <Monitor size={16} />,
      execute: () => setTheme('system'),
    },
    {
      id: 'fullscreen',
      label: document.fullscreenElement ? '退出全屏' : '进入全屏',
      description: '视图',
      icon: <Maximize size={16} />,
      execute: () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen()
        } else {
          document.exitFullscreen()
        }
      },
    },
    {
      id: 'sidebar-toggle',
      label: '切换侧边栏',
      description: '视图',
      icon: <PanelLeft size={16} />,
      execute: toggleSidebar,
    },
  ]

  // 过滤掉当前已激活的主题
  const available = actions.filter((a) => {
    if (a.id === 'theme-light' && theme === 'light') return false
    if (a.id === 'theme-dark' && theme === 'dark') return false
    if (a.id === 'theme-system' && theme === 'system') return false
    return true
  })

  const filtered = query
    ? available.filter((a) => a.label.includes(query) || a.description.includes(query))
    : available

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 0)

      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          close()
        }
      }
      window.addEventListener('keydown', handleEsc)
      return () => window.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, close])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleSelect = (action: Action) => {
    close()
    action.execute()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      handleSelect(filtered[activeIndex])
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh]">
      <div className="absolute inset-0 bg-black/50" onClick={close} />

      <div className="relative w-full max-w-lg rounded-lg border bg-background shadow-2xl">
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <Command size={18} className="text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入操作..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-64 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-muted-foreground">
              无匹配结果
            </div>
          ) : (
            filtered.map((action, index) => (
              <button
                key={action.id}
                onClick={() => handleSelect(action)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  index === activeIndex
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:bg-accent/50'
                )}
              >
                <span className="text-muted-foreground">{action.icon}</span>
                <span className="flex-1 text-left">{action.label}</span>
                <span className="text-xs text-muted-foreground">{action.description}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
