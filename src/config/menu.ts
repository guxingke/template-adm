import { LucideIcon, LayoutDashboard, Users, Settings } from 'lucide-react'

export interface MenuItem {
  id: string
  label: string
  icon: LucideIcon
  path?: string
  children?: { id: string; label: string; path: string }[]
}

export const menuConfig: MenuItem[] = [
  {
    id: 'dashboard',
    label: '仪表盘',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    id: 'users',
    label: '用户管理',
    icon: Users,
    children: [
      { id: 'user-list', label: '用户列表', path: '/users' },
      { id: 'user-roles', label: '角色管理', path: '/users/roles' },
    ],
  },
  {
    id: 'settings',
    label: '系统设置',
    icon: Settings,
    path: '/settings',
  },
]
