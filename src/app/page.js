"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Users, Activity, CreditCard, ArrowUpRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  
  const stats = [
    {
      title: "Total Users",
      value: "10,482",
      change: "+12.5%",
      icon: Users,
    },
    {
      title: "Active Sessions",
      value: "1,204",
      change: "+5.2%",
      icon: Activity,
    },
    {
      title: "Monthly Revenue",
      value: "$45,231",
      change: "+18.1%",
      icon: CreditCard,
    },
  ];

  return (
    <DashboardLayout allowedRoles={["Admin", "Manager", "User"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome back, {user?.name || "User"}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Here's what's happening with your project today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <p className="flex items-center text-xs text-green-600 dark:text-green-400 mt-1 font-medium">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="grid gap-4 md:grid-cols-2">
           <Card className="h-64 flex items-center justify-center bg-gray-50 dark:bg-slate-800/50">
             <p className="text-gray-500 dark:text-gray-400">Activity Chart Placeholder</p>
           </Card>
           <Card className="h-64 flex items-center justify-center bg-gray-50 dark:bg-slate-800/50">
             <p className="text-gray-500 dark:text-gray-400">Recent Users Placeholder</p>
           </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
