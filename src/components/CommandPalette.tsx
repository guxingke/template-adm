import { useEffect, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { useCommandPaletteStore } from '@/store'
import { menuConfig } from '@/config/menu'
import { cn } from '@/lib/utils'

interface Command {
  id: string
  label: string
  path: string
  group: string
}

function getCommands(): Command[] {
  const commands: Command[] = []
  for (const item of menuConfig) {
    if (item.children) {
      for (const child of item.children) {
        commands.push({
          id: child.id,
          label: child.label,
          path: child.path,
          group: item.label,
        })
      }
    } else if (item.path) {
      commands.push({
        id: item.id,
        label: item.label,
        path: item.path,
        group: '导航',
      })
    }
  }
  return commands
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPaletteStore()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const commands = getCommands()
  const filtered = query
    ? commands.filter((cmd) => cmd.label.includes(query) || cmd.group.includes(query))
    : commands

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

  const handleSelect = (cmd: Command) => {
    close()
    navigate({ to: cmd.path })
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
      {/* 遮罩 */}
      <div className="absolute inset-0 bg-black/50" onClick={close} />

      {/* 弹框 */}
      <div className="relative w-full max-w-lg rounded-lg border bg-background shadow-2xl">
        {/* 搜索输入 */}
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <Search size={18} className="text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入命令或页面名称..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* 结果列表 */}
        <div className="max-h-64 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-muted-foreground">
              无匹配结果
            </div>
          ) : (
            filtered.map((cmd, index) => (
              <button
                key={cmd.id}
                onClick={() => handleSelect(cmd)}
                className={cn(
                  'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
                  index === activeIndex
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:bg-accent/50'
                )}
              >
                <span>{cmd.label}</span>
                <span className="text-xs text-muted-foreground">{cmd.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
