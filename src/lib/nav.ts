import {
  LayoutDashboard,
  Users,
  Building2,
  UtensilsCrossed,
  ClipboardList,
  ChefHat,
  CreditCard,
  Bike,
  ShoppingBag,
  BarChart3,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Role } from './types';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAV: Record<Role, NavItem[]> = {
  ADMIN: [
    { to: '/portal', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/portal/users', label: 'Users', icon: Users },
    { to: '/portal/branches', label: 'Branches', icon: Building2 },
  ],
  HQ_MANAGER: [
    { to: '/portal', label: 'Chain Analytics', icon: BarChart3, end: true },
    { to: '/portal/branches', label: 'Branches', icon: Building2 },
  ],
  BRANCH_MANAGER: [
    { to: '/portal', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/portal/orders', label: 'Orders', icon: ClipboardList },
    { to: '/portal/menu', label: 'Menu', icon: UtensilsCrossed },
    { to: '/portal/staff', label: 'Staff', icon: Users },
  ],
  WAITER: [
    { to: '/portal', label: 'New Order', icon: UtensilsCrossed, end: true },
    { to: '/portal/orders', label: 'Floor Orders', icon: ClipboardList },
  ],
  CHEF: [{ to: '/portal', label: 'Kitchen Pass', icon: ChefHat, end: true }],
  CASHIER: [{ to: '/portal', label: 'Till', icon: CreditCard, end: true }],
  DELIVERY: [{ to: '/portal', label: 'My Deliveries', icon: Bike, end: true }],
  CUSTOMER: [
    { to: '/portal', label: 'Order Food', icon: ShoppingBag, end: true },
    { to: '/portal/my-orders', label: 'My Orders', icon: ClipboardList },
  ],
};
