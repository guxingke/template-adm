import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">欢迎</h1>
      <p className="text-muted-foreground">
        后台管理模板 - 基于 React + TanStack Router + Zustand
      </p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">快速开始</div>
          <div className="mt-2 text-lg">添加你的路由页面开始开发</div>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">功能特性</div>
          <div className="mt-2 text-lg">侧边栏 · 主题切换 · 命令面板</div>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">现代技术栈</div>
          <div className="mt-2 text-lg">React 19 · Vite 6 · Tailwind CSS 4</div>
        </div>
      </div>
    </div>
  )
}
