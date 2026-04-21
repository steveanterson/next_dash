"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { ProtectedRoute } from "./ProtectedRoute";

export function DashboardLayout({ children, allowedRoles = [] }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-slate-900 transition-colors">
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          
          <main className="flex-1 w-full p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
