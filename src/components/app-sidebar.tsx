import React from "react";
import { Calendar, Users, Settings, LayoutDashboard, Info } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { useRotaStore } from "@/lib/store";
export function AppSidebar(): JSX.Element {
  const setViewMode = useRotaStore((s) => s.setViewMode);
  const viewMode = useRotaStore((s) => s.viewMode);
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-4">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">R</div>
          <span className="text-lg font-bold tracking-tight">RotaMaster</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton 
                isActive={viewMode === 'dashboard'} 
                onClick={() => setViewMode('dashboard')}
              >
                <LayoutDashboard /> <span>Schedule</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                isActive={viewMode === 'admin'} 
                onClick={() => setViewMode('admin')}
              >
                <Settings /> <span>Configuration</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Information</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#"><Info /> <span>Logic Help</span></a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-4 py-4 text-[10px] text-muted-foreground uppercase tracking-widest border-t">
          v1.0.0-Stable
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}