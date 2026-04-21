"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Shield } from "lucide-react";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 400)); // mock delay
    updateProfile(name);
    setIsSaving(false);
  };

  return (
    <DashboardLayout allowedRoles={["Admin", "Manager", "User"]}>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Your Profile
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your personal information and account preferences.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-gray-100 dark:border-slate-800">
                <div className="h-24 w-24 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 flex items-center justify-center text-3xl font-bold">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{user?.name}</h3>
                  <div className="flex items-center mt-1 text-gray-500 dark:text-gray-400 text-sm">
                    <Shield className="h-4 w-4 mr-1 text-blue-500" />
                    {user?.role} Access
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Full Name
                  </label>
                  <Input 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="Enter your full name" 
                  />
                </div>
                
                <div className="grid gap-2">
                  <label className="text-sm font-medium flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Address
                  </label>
                  <Input defaultValue={user?.email} disabled className="opacity-70 bg-gray-50 dark:bg-slate-800" />
                  <p className="text-xs text-gray-400">Your email address cannot be changed right now.</p>
                </div>
              </div>
              
              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="primary" isLoading={isSaving}>Save Changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
