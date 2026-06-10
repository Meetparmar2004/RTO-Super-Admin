export const APP_NAME = import.meta.env.VITE_APP_NAME || 'RTO Super Admin'

export const OTP_PURPOSE = {
  PASSWORD_RESET: 'PASSWORD_RESET',
}
export const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY || 'rto_admin_token'
export const REFRESH_TOKEN_KEY = import.meta.env.VITE_REFRESH_TOKEN_KEY || 'rto_admin_refresh_token'

export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  DEALER: 'dealer',
  AGENT: 'agent',
}

export const USER_STATUS = {
  ACTIVE: 'active',
  PENDING: 'pending',
  SUSPENDED: 'suspended',
  REJECTED: 'rejected',
}

export const REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  IN_PROGRESS: 'in_progress',
}

export const REQUEST_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
}

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  EXPIRING: 'expiring',
  EXPIRED: 'expired',
}

export const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Dealers', path: '/dealers', icon: 'Store' },
  { label: 'State & City', path: '/state-city', icon: 'MapPin' },
  { label: 'Users', path: '/users', icon: 'Users' },
  { label: 'Requests', path: '/requests', icon: 'FileText' },
  { label: 'Subscriptions', path: '/subscriptions', icon: 'CreditCard' },
  { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  { label: 'Activity Logs', path: '/activity', icon: 'Activity' },
  { label: 'Settings', path: '/settings', icon: 'Settings' },
]

export const STATUS_COLORS = {
  active: 'bg-success/10 text-success border-success/20',
  pending: 'bg-warning/10 text-warning border-warning/20',
  suspended: 'bg-destructive/10 text-destructive border-destructive/20',
  rejected: 'bg-destructive/10 text-destructive border-destructive/20',
  approved: 'bg-success/10 text-success border-success/20',
  in_progress: 'bg-primary/10 text-primary border-primary/20',
  expiring: 'bg-warning/10 text-warning border-warning/20',
  expired: 'bg-destructive/10 text-destructive border-destructive/20',
  low: 'bg-muted text-muted-foreground border-border',
  medium: 'bg-warning/10 text-warning border-warning/20',
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  urgent: 'bg-destructive text-white border-destructive',
}
