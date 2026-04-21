"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/components/ui/Button";
import { LayoutDashboard, Users, Settings, X, User } from "lucide-react";

export function Sidebar({ open, setOpen }) {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const navItems = [
    {
      title: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
      roles: ["Admin", "Manager", "User"],
    },
    {
      title: "Users",
      href: "/users",
      icon: Users,
      roles: ["Admin", "Manager"],
    },
    {
      title: "Profile",
      href: "/profile",
      icon: User,
      roles: ["Admin", "Manager", "User"],
    },
  ];

  const filteredNavItems = navItems.filter((item) =>
    user && item.roles.includes(user.role)
  );

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 flex flex-col",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center px-6 border-b border-gray-200 dark:border-slate-800 justify-between lg:justify-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-500">
            <LayoutDashboard className="h-6 w-6" />
            <span>AdminPro</span>
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                    : "text-gray-700 hover:bg-gray-100 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                )}
                onClick={() => setOpen(false)}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    isActive
                      ? "text-blue-700 dark:text-blue-300"
                      : "text-gray-400 group-hover:text-gray-500 dark:text-slate-400 dark:group-hover:text-slate-300"
                  )}
                  aria-hidden="true"
                />
                {item.title}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-gray-200 dark:border-slate-800">
          <div className="bg-blue-50 dark:bg-slate-800 rounded-lg p-4 flex flex-col items-center text-center">
             <div className="h-10 w-10 bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 rounded-full flex items-center justify-center font-bold mb-2">
                {user?.role?.charAt(0) || "U"}
             </div>
             <p className="font-semibold text-sm text-gray-900 dark:text-white capitalize">{user?.role} Access</p>
          </div>
        </div>
      </aside>
    </>
  );
}
