/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Settings,
  GraduationCap,
  Users,
  Wallet,
  Clock,
  CreditCard,
} from "lucide-react"

import { NavItems } from "@/components/nav-items"
import { NavUser } from "@/components/nav-user"
import { SidebarLogo } from "@/components/sidebar-logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const user = {
  name: "Admin",
  email: "admin@gmail.com",
  avatar: "/avatars/shadcn.jpg",
  // role: "Student",
}

const role = "STUDENT"

const menus: Record<string, any[]> = {
  STUDENT: [
    { title: "Dashboard", url: "/dashboard/student", icon: LayoutDashboard },
    { title: "Calendar", url: "/dashboard/student/calender", icon: CalendarDays },
    { title: "My Booking", url: "/dashboard/student/my-bookings", icon: BookOpen },
    { title: "My Credit", url: "/dashboard/student/my-credit", icon: CreditCard },
    { title: "My Account", url: "/dashboard/student/my-account", icon: Settings },
  ],

  TEACHER: [
    { title: "Dashboard", url: "/dashboard/teacher", icon: LayoutDashboard },
    { title: "My Schedule", url: "/dashboard/teacher/my-schedules", icon: Clock },
    { title: "My Students", url: "/dashboard/teacher/my-students", icon: Users },
    { title: "My Lessons", url: "/dashboard/teacher/my-lessons", icon: GraduationCap },
    { title: "My Earnings", url: "/dashboard/teacher/my-earnings", icon: Wallet },
    { title: "My Account", url: "/dashboard/teacher/my-account", icon: Settings },
  ],
}

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const navItems = menus[role] || []

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarLogo />
      </SidebarHeader>

      <SidebarContent>
        <NavItems items={navItems} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
