export interface SidebarItem {
  label: string;
  route?: string;              // optional (if parent-only section)
  icon?: string;               // optional icon
  children?: SidebarItem[];    // recursive support
}

export const USER_SIDEBAR_MENU: SidebarItem[] = [
  {
    label: 'Dashboard',
    route: '/dashboard',
    icon: '⌂',
  },
  {
    label: 'Execution Management',
    route: '/execution',
    icon: '↗',
    children: [
      {
        label: 'EMS Dashboard',
        route: '/execution'
      },
      {
        label: 'Action Plans',
        route: '/execution/plans'
      },
      {
        label: 'Action Entries',
        route: '/execution/entries'
      }
    ]
  },
  {
    label: 'Goal Management',
    route: '/goals',
    icon: '◎',
    children: [
      {
        label: 'GMS Dashboard',
        route: '/goals'
      },
      {
        label: 'Goals',
        route: '/goals/list'
      }
    ]
  }
];
