"use client";

import { useState, useEffect, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import toast from "react-hot-toast";
import { Search, ChevronLeft, ChevronRight, Edit2, ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters & Search
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Edit Modal State
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Add Modal State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newUser, setNewUser] = useState({ firstName: "", lastName: "", email: "", role: "user", age: 30 });
  
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/users?limit=150");
      const data = await res.json();
      
      const localAddedUsers = JSON.parse(localStorage.getItem("added_users") || "[]");
      setUsers([...localAddedUsers, ...(data.users || [])]);
    } catch (error) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Filter & Search Logic
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch = 
        u.firstName.toLowerCase().includes(search.toLowerCase()) || 
        u.lastName.toLowerCase().includes(search.toLowerCase()) || 
        u.email.toLowerCase().includes(search.toLowerCase());
        
      const matchesRole = roleFilter === "All" || u.role === roleFilter.toLowerCase();
      
      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage]);

  // Handle Edit Submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingUser) return;
    
    // Validate
    if (!editingUser.firstName || !editingUser.lastName || !editingUser.email) {
      toast.error("Please fill all required fields");
      return;
    }
    
    // Mock Update
    setUsers(users.map(u => u.id === editingUser.id ? editingUser : u));
    toast.success("User updated successfully");
    setIsEditOpen(false);
  };

  // Handle Add Submit
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newUser.firstName || !newUser.lastName || !newUser.email) {
      toast.error("Please fill all required fields");
      return;
    }
    
    // Mock Add
    const id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const userWithId = { ...newUser, id, image: `https://dummyjson.com/icon/${newUser.firstName.toLowerCase()}/128` };
    
    const localAddedUsers = JSON.parse(localStorage.getItem("added_users") || "[]");
    localStorage.setItem("added_users", JSON.stringify([userWithId, ...localAddedUsers]));
    
    setUsers([userWithId, ...users]);
    toast.success("User added successfully and saved locally");
    setIsAddOpen(false);
    setNewUser({ firstName: "", lastName: "", email: "", role: "user", age: 30 }); // Reset form
  };

  // Roles for filter
  const roles = ["All", "Admin", "User", "Moderator"];

  return (
    <DashboardLayout allowedRoles={["Admin", "Manager"]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Users Management
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Manage your team members and their account permissions.
            </p>
          </div>
          {currentUser?.role === "Admin" && (
            <Button variant="primary" onClick={() => setIsAddOpen(true)}>Add User</Button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-800">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9 h-10 w-full"
            />
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            {roles.map(r => (
              <button
                key={r}
                onClick={() => {
                  setRoleFilter(r);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  roleFilter === r
                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:hover:bg-slate-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 shadow-sm border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Age</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array(itemsPerPage).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><div className="h-4 w-32 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" /></TableCell>
                    <TableCell><div className="h-4 w-48 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" /></TableCell>
                    <TableCell><div className="h-6 w-16 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse" /></TableCell>
                    <TableCell><div className="h-4 w-8 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" /></TableCell>
                    <TableCell className="text-right"><div className="h-8 w-8 bg-gray-200 dark:bg-slate-700 rounded ml-auto animate-pulse" /></TableCell>
                  </TableRow>
                ))
              ) : paginatedUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                       <ShieldAlert className="h-8 w-8 mb-2 text-gray-400" />
                       No users found matching your criteria.
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium text-gray-900 dark:text-white">
                      <div className="flex items-center gap-3">
                        <img src={u.image} alt={u.firstName} className="h-8 w-8 rounded-full bg-gray-100 dark:bg-slate-800" />
                        {u.firstName} {u.lastName}
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-500 dark:text-slate-400">{u.email}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                        u.role === "admin" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" :
                        u.role === "moderator" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      }`}>
                        {u.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-500 dark:text-slate-400">{u.age}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingUser({...u});
                          setIsEditOpen(true);
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          
          {/* Pagination Controls */}
          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-slate-800">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} results
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Prev
                </Button>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mx-2">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit User Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit User">
        {editingUser && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium">First Name</label>
                <Input
                  value={editingUser.firstName}
                  onChange={e => setEditingUser({...editingUser, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Last Name</label>
                <Input
                  value={editingUser.lastName}
                  onChange={e => setEditingUser({...editingUser, lastName: e.target.value})}
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                value={editingUser.email}
                onChange={e => setEditingUser({...editingUser, email: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Role</label>
              {/* Only Admins can change roles */}
              <select
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                value={editingUser.role}
                onChange={e => setEditingUser({...editingUser, role: e.target.value})}
                disabled={currentUser?.role !== "Admin"}
              >
                <option value="admin">Admin</option>
                <option value="moderator">Moderator</option>
                <option value="user">User</option>
              </select>
              {currentUser?.role !== "Admin" && (
                <p className="text-xs mt-1 text-gray-500">Only Admins can modify roles.</p>
              )}
            </div>

            <div className="pt-4 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Add User Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New User">
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">First Name</label>
              <Input
                value={newUser.firstName}
                onChange={e => setNewUser({...newUser, firstName: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Last Name</label>
              <Input
                value={newUser.lastName}
                onChange={e => setNewUser({...newUser, lastName: e.target.value})}
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium">Email</label>
            <Input
              type="email"
              value={newUser.email}
              onChange={e => setNewUser({...newUser, email: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Role</label>
            <select
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50 transition-colors"
              value={newUser.role}
              onChange={e => setNewUser({...newUser, role: e.target.value})}
            >
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
              <option value="user">User</option>
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Add User</Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
