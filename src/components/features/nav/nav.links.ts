import { Banknote, Landmark, LayoutDashboard, Settings, Tag, Target } from 'lucide-vue-next'

export const LINKS = [
  {
    name: 'Home',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    name: 'Transactions',
    path: '/transactions',
    icon: Banknote,
  },
  {
    name: 'Accounts',
    path: '/accounts',
    icon: Landmark,
  },
  {
    name: 'Budgets',
    path: '/budgets',
    icon: Target,
  },
  {
    name: 'Categories',
    path: '/categories',
    icon: Tag,
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]
