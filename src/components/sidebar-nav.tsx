'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Car, FileText, Fuel, LayoutDashboard, Wrench, Users } from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { useRole } from '@/context/role-context';
import type { RoleType } from '@/lib/types';
import { useMemo } from 'react';

const allLinks = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: ['admin', 'manager', 'mechanic', 'driver'],
  },
  {
    href: '/vehicles',
    label: 'Vehicles',
    icon: Car,
    roles: ['admin', 'manager', 'mechanic', 'driver'],
  },
  {
    href: '/maintenance',
    label: 'Maintenance',
    icon: Wrench,
    roles: ['admin', 'manager', 'mechanic'],
  },
  {
    href: '/fuel',
    label: 'Fuel',
    icon: Fuel,
    roles: ['admin', 'manager', 'mechanic'],
  },
  {
    href: '/roles',
    label: 'Roles',
    icon: Users,
    roles: ['admin', 'manager'],
  },
  {
    href: '/reports',
    label: 'Reports',
    icon: FileText,
    roles: ['admin', 'manager'],
  },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { role } = useRole();

  const accessibleLinks = useMemo(() => {
    const userRole = role.toLowerCase();
    return allLinks.filter(link => link.roles.includes(userRole));
  }, [role]);

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-primary"
            fill="currentColor"
          >
            <path d="M18.587 18.213C19.467 17.15 20 15.86 20 14.5C20 12.16 18.42 10.21 16.22 9.53C15.53 6.44 12.55 4 9 4C5.45 4 2.47 6.44 1.78 9.53C-.42 10.21 1.25164e-15 12.16 0 14.5C0 15.86 .53 17.15 1.41 18.21C1.352 18.463 1.321 18.728 1.321 19C1.321 20.488 2.512 21.679 4 21.679C5.244 21.679 6.273 20.873 6.603 19.74C7.309 20.155 8.125 20.4 9 20.4C9.875 20.4 10.691 20.155 11.397 19.74C11.727 20.873 12.756 21.679 14 21.679C15.488 21.679 16.679 20.488 16.679 19C16.679 18.728 16.648 18.463 16.59 18.213H18.587ZM4 20C3.448 20 3 19.552 3 19C3 18.448 3.448 18 4 18C4.552 18 5 18.448 5 19C5 19.552 4.552 20 4 20ZM14 20C13.448 20 13 19.552 13 19C13 18.448 13.448 18 14 18C14.552 18 15 18.448 15 19C15 19.552 14.552 20 14 20Z" />
          </svg>
          <span className="text-xl font-semibold truncate">FleetWise</span>
        </div>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-2">
        <SidebarMenu>
          {accessibleLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href}
                tooltip={link.label}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span className="truncate">{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
