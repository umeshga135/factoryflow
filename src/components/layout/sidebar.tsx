

'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  Factory,
  Bot,
  FileText,
  Settings,
  CircleHelp,
  LogOut,
  ClipboardList,
  CalendarClock,
  Landmark,
  Users,
  ShoppingCart,
  Truck,
  Package,
  GanttChartSquare,
  Warehouse,
  ShieldCheck,
  User,
  Briefcase,
  FolderKanban,
  ClipboardCheck,
  FileCheck,
  HardDrive,
  Database,
  Shapes,
  Brush,
  Layout,
  GitMerge,
  Component,
  Wrench,
  ArrowRightLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/designer', label: 'Designer', icon: Brush },
  { href: '/devices', label: 'Devices', icon: HardDrive },
  { href: '/machines', label: 'Machines', icon: Factory },
  { href: '/areas', label: 'Areas', icon: Layout },
  { href: '/recipes', label: 'Recipes', icon: ClipboardList },
  { href: '/production-planning', label: 'Planning', icon: CalendarClock },
  { href: '/job-manager', label: 'Job Manager', icon: GanttChartSquare },
  { href: '/predictive-maintenance', label: 'Predictive AI', icon: Bot },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/symbols', label: 'Symbols', icon: Shapes },
  { href: '/accounting', label: 'Accounting', icon: Landmark },
  { href: '/human-capital', label: 'HR', icon: Users },
  { href: '/sales', label: 'Sales', icon: ShoppingCart },
  { href: '/purchasing', label: 'Purchasing', icon: Truck },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/inventory/components', label: 'Components', icon: Component },
  { href: '/inventory/processes', label: 'Processes', icon: Wrench },
  { href: '/inventory/bill-of-materials', label: 'BOM', icon: GitMerge },
  { href: '/material-transactions', label: 'Material Transactions', icon: ArrowRightLeft },
  { href: '/quality', label: 'Quality', icon: ShieldCheck },
  { href: '/control-plan', label: 'Control Plan', icon: FileCheck },
  { href: '/compliance', label: 'Compliance', icon: ClipboardCheck },
  { href: '/document-control', label: 'Documents', icon: FolderKanban },
  { href: '/firebase-demo', label: 'Firebase Demo', icon: Database },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const portalItems = [
    { href: '/employee-portal', label: 'Employee Portal', icon: User },
    { href: '/supplier-portal', label: 'Supplier Portal', icon: Briefcase },
    { href: '/customer-portal', label: 'Customer Portal', icon: Users },
]

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-md p-1.5 text-primary-foreground">
            <Factory size={24} />
          </div>
          <span className="text-lg font-semibold">FactoryFlow</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
         <SidebarMenu>
            <SidebarMenuItem>
                <div className="p-2 text-xs text-muted-foreground font-semibold">Portals</div>
            </SidebarMenuItem>
          {portalItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Help">
              <CircleHelp />
              <span>Help</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/login">
              <SidebarMenuButton tooltip="Logout">
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
