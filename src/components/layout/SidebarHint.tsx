import { ChevronRight } from 'lucide-react'
import { useSidebarStore } from '@/store'
import { cn } from '@/lib/utils'

export function SidebarHint() {
  const { open } = useSidebarStore()

  return (
    <button
      onClick={open}
      className={cn(
        'fixed bottom-3 left-0 z-50',
        'flex h-8 w-4 items-center justify-center',
        'rounded-r-md border border-l-0 border-border',
        'bg-background/80 backdrop-blur-sm',
        'text-muted-foreground transition-all duration-200',
        'hover:w-6 hover:bg-accent hover:text-accent-foreground',
        'group'
      )}
      title="展开侧边栏"
    >
      <ChevronRight
        size={14}
        className="transition-transform group-hover:translate-x-0.5"
      />
    </button>
  )
}
