import { useState, useEffect, useMemo } from "react";
import {
  Users,
  UserCheck,
  UserPlus,
  Shield,
  Key,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Edit2,
  RefreshCw,
  Lock,
  Mail,
  Building,
  Briefcase,
  AlertCircle,
  Eye,
  EyeOff,
  Link as LinkIcon,
  Sparkles,
} from "lucide-react";
import userManagementService from "../services/userManagementService";
import { useNotification } from "../../../contexts/NotificationContext";

const ROLES = [
  { value: "ADMIN", label: "Administrator", badge: "bg-amber-400/10 text-amber-300 border-amber-400/30" },
  { value: "HR", label: "HR Manager", badge: "bg-purple-400/10 text-purple-300 border-purple-400/30" },
  { value: "ASM", label: "Area Sales Manager", badge: "bg-blue-400/10 text-blue-300 border-blue-400/30" },
  { value: "SALES_EXECUTIVE", label: "Sales Executive", badge: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30" },
];

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [unlinkedEmployees, setUnlinkedEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    employee_id: "",
    name: "",
    email: "",
    username: "",
    password: "ConnectX@123",
    role: "SALES_EXECUTIVE",
    status: "Active",
    designation: "",
    department_name: "",
  });

  const [newPassword, setNewPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { showSuccess, showError } = useNotification();

  const loadData = async () => {
    setLoading(true);
    try {
      const [userList, unlinkedList] = await Promise.all([
        userManagementService.getUsers(),
        userManagementService.getUnlinkedEmployees(),
      ]);
      setUsers(userList);
      setUnlinkedEmployees(unlinkedList);
    } catch {
      showError("Failed to load user management data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const term = search.toLowerCase();
      const matchSearch =
        !search ||
        (u.name && u.name.toLowerCase().includes(term)) ||
        (u.email && u.email.toLowerCase().includes(term)) ||
        (u.username && u.username.toLowerCase().includes(term)) ||
        (u.employee_code && u.employee_code.toLowerCase().includes(term));

      const matchRole = roleFilter === "ALL" || u.role === roleFilter;
      const matchStatus = statusFilter === "ALL" || u.status === statusFilter;

      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Metrics
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === "Active").length;
    const linked = users.filter((u) => Boolean(u.employee_id)).length;
    const admins = users.filter((u) => u.role === "ADMIN").length;
    return { total, active, linked, admins };
  }, [users]);

  // Handle employee select in create modal
  const handleEmployeeSelect = (empId) => {
    if (!empId) {
      setFormData((prev) => ({
        ...prev,
        employee_id: "",
        name: "",
        email: "",
        username: "",
        designation: "",
        department_name: "",
      }));
      return;
    }

    const emp = unlinkedEmployees.find((e) => e.employee_id === empId);
    if (emp) {
      const suggestedRole = emp.department_name === "Human Resources"
        ? "HR"
        : emp.designation_name?.toLowerCase().includes("manager") || emp.designation_name === "Area Sales Manager"
        ? "ASM"
        : "SALES_EXECUTIVE";

      setFormData((prev) => ({
        ...prev,
        employee_id: emp.employee_id,
        name: emp.full_name,
        email: emp.email,
        username: emp.email.split("@")[0].toLowerCase().replace(/[^a-z0-9.]/g, ""),
        designation: emp.designation_name || "",
        department_name: emp.department_name || "",
        role: suggestedRole,
      }));
    }
  };

  // Submit create user
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      showError("Email and password are required.");
      return;
    }

    setSubmitting(true);
    try {
      await userManagementService.createUser(formData);
      showSuccess(`User account created for ${formData.name || formData.email}. They can now log in!`);
      setShowCreateModal(false);
      setFormData({
        employee_id: "",
        name: "",
        email: "",
        username: "",
        password: "ConnectX@123",
        role: "SALES_EXECUTIVE",
        status: "Active",
        designation: "",
        department_name: "",
      });
      loadData();
    } catch (err) {
      showError(err.message || "Failed to create user.");
    } finally {
      setSubmitting(false);
    }
  };

  // Submit reset password
  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      showError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await userManagementService.resetPassword(selectedUser.id || selectedUser.user_id, newPassword);
      showSuccess(`Password updated for ${selectedUser.name || selectedUser.email}.`);
      setShowResetModal(false);
      setNewPassword("");
    } catch (err) {
      showError(err.message || "Failed to reset password.");
    } finally {
      setSubmitting(false);
    }
  };

  // Submit edit user
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await userManagementService.updateUser(selectedUser.id || selectedUser.user_id, {
        role: selectedUser.role,
        status: selectedUser.status,
        name: selectedUser.name,
        designation: selectedUser.designation,
      });
      showSuccess("User account updated successfully.");
      setShowEditModal(false);
      loadData();
    } catch (err) {
      showError(err.message || "Failed to update user.");
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle user status
  const handleToggleStatus = async (user) => {
    const nextStatus = user.status === "Active" ? "Inactive" : "Active";
    try {
      await userManagementService.updateUser(user.id || user.user_id, { status: nextStatus });
      showSuccess(`User marked as ${nextStatus}.`);
      loadData();
    } catch {
      showError("Failed to update status.");
    }
  };

  return (
    <div className="space-y-6 page-enter pb-12">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border/50 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
              <Shield size={18} />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white font-display">
              User Management & Access Control
            </h1>
          </div>
          <p className="text-sm text-foreground-muted">
            Manage system login accounts, link employee directory profiles, assign roles, and control access permissions.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="p-2.5 rounded-xl border border-border bg-card hover:bg-card-hover text-foreground-muted hover:text-white transition-colors"
            title="Refresh Data"
          >
            <RefreshCw size={17} className={loading ? "animate-spin text-amber-400" : ""} />
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary py-2.5 px-4 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer shadow-md shadow-amber-500/10"
          >
            <UserPlus size={17} />
            Create User Login
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-5 rounded-2xl bg-card border border-border/70 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
            <Users size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Total Users</p>
            <p className="text-2xl font-black text-white mt-0.5">{stats.total}</p>
          </div>
        </div>

        <div className="card p-5 rounded-2xl bg-card border border-border/70 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
            <UserCheck size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Active Logins</p>
            <p className="text-2xl font-black text-emerald-400 mt-0.5">{stats.active}</p>
          </div>
        </div>

        <div className="card p-5 rounded-2xl bg-card border border-border/70 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-400/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
            <LinkIcon size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Employee Linked</p>
            <p className="text-2xl font-black text-blue-400 mt-0.5">{stats.linked}</p>
          </div>
        </div>

        <div className="card p-5 rounded-2xl bg-card border border-border/70 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-400">
            <Shield size={22} />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider">Admin Users</p>
            <p className="text-2xl font-black text-purple-400 mt-0.5">{stats.admins}</p>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="card p-4 rounded-2xl bg-card border border-border/70 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, code..."
            className="w-full bg-background-elevated/80 border border-border pl-10 pr-4 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary transition-all"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground-muted uppercase">
            <Filter size={14} />
            Role:
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-background-elevated/80 border border-border px-3 py-2 rounded-xl text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">Administrator</option>
            <option value="HR">HR Manager</option>
            <option value="ASM">Area Sales Manager</option>
            <option value="SALES_EXECUTIVE">Sales Executive</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-background-elevated/80 border border-border px-3 py-2 rounded-xl text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="ALL">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="card rounded-2xl border border-border/70 overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background-secondary/60 text-xs font-bold text-foreground-muted uppercase tracking-wider">
                <th className="py-4 px-6">User / Account</th>
                <th className="py-4 px-6">Linked Employee</th>
                <th className="py-4 px-6">Assigned Role</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Last Login</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-foreground-muted">
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                    Loading accounts...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-foreground-muted">
                    No user accounts match your filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const roleConfig = ROLES.find((r) => r.value === user.role) || {
                    label: user.role,
                    badge: "bg-slate-400/10 text-slate-300 border-slate-400/20",
                  };
                  const initials = (user.name || user.username || "U")
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase();

                  return (
                    <tr key={user.id || user.user_id} className="hover:bg-white/[0.02] transition-colors">
                      {/* User Info */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary text-xs shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="font-bold text-white flex items-center gap-1.5">
                              {user.name || user.username}
                              {user.role === "ADMIN" && (
                                <span title="Administrator">
                                  <Shield size={13} className="text-amber-400" />
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-foreground-muted">{user.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Linked Employee */}
                      <td className="py-4 px-6">
                        {user.employee_id ? (
                          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold">
                            <span className="font-mono text-[11px] text-blue-400">
                              {user.employee_code || "EMP"}
                            </span>
                            <span>{user.employee_name || user.name}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-foreground-muted italic">Unlinked account</span>
                        )}
                      </td>

                      {/* Role Badge */}
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${roleConfig.badge}`}
                        >
                          {roleConfig.label}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-6">
                        <button
                          onClick={() => handleToggleStatus(user)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            user.status === "Active"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
                              : "bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20"
                          }`}
                          title="Click to toggle status"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === "Active" ? "bg-emerald-400" : "bg-rose-400"
                            }`}
                          />
                          {user.status}
                        </button>
                      </td>

                      {/* Last Login */}
                      <td className="py-4 px-6 text-xs text-foreground-muted">
                        {user.last_login_at
                          ? new Date(user.last_login_at).toLocaleString([], {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Never logged in"}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setNewPassword("");
                              setShowResetModal(true);
                            }}
                            className="p-1.5 rounded-lg border border-border bg-card hover:bg-amber-400/10 hover:border-amber-400/30 hover:text-amber-300 text-foreground-muted transition-colors"
                            title="Reset Password"
                          >
                            <Key size={15} />
                          </button>

                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowEditModal(true);
                            }}
                            className="p-1.5 rounded-lg border border-border bg-card hover:bg-card-hover text-foreground-muted hover:text-white transition-colors"
                            title="Edit Role / Info"
                          >
                            <Edit2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: Create User Login */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg card rounded-2xl border border-border bg-[#141416] p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                  <UserPlus size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Create Employee Login</h3>
                  <p className="text-xs text-foreground-muted">Provision credentials for workforce access</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-foreground-muted hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              {/* Employee Selection */}
              <div>
                <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                  Link with Employee
                </label>
                <select
                  value={formData.employee_id}
                  onChange={(e) => handleEmployeeSelect(e.target.value)}
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                >
                  <option value="">-- Standalone User (No Employee Link) --</option>
                  {unlinkedEmployees.map((emp) => (
                    <option key={emp.employee_id} value={emp.employee_id}>
                      [{emp.employee_code}] {emp.full_name} ({emp.designation_name || emp.department_name})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-foreground-muted mt-1">
                  Selecting an employee auto-populates their email and profile details.
                </p>
              </div>

              {/* Full Name & Username */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="e.g. rahul.sharma"
                    className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Work Email */}
              <div>
                <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                  Login Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="employee@connectx.com"
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                />
              </div>

              {/* Initial Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider">
                    Initial Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, password: `ConnectX@${Math.floor(100 + Math.random() * 900)}` })}
                    className="text-xs text-amber-400 hover:text-amber-300 font-semibold"
                  >
                    Generate Random
                  </button>
                </div>
                <input
                  type="text"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm font-mono text-white outline-none focus:border-primary"
                />
              </div>

              {/* Role & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                    System Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                  >
                    {ROLES.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                    Account Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border mt-5">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-card"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Creating..." : "Save & Provision Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Reset Password */}
      {showResetModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md card rounded-2xl border border-border bg-[#141416] p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                  <Key size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Reset User Password</h3>
                  <p className="text-xs text-foreground-muted">Update login password for {selectedUser.name}</p>
                </div>
              </div>
              <button
                onClick={() => setShowResetModal(false)}
                className="text-foreground-muted hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300">
                <p><strong>Account:</strong> {selectedUser.email}</p>
                <p className="mt-1"><strong>Role:</strong> {selectedUser.role}</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider">
                    New Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setNewPassword(`ConnectX@${Math.floor(100 + Math.random() * 900)}`)}
                    className="text-xs text-amber-400 hover:text-amber-300 font-semibold"
                  >
                    Generate Random
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="Enter at least 6 characters"
                    className="w-full bg-background-elevated border border-border pl-3.5 pr-10 py-2.5 rounded-xl text-sm font-mono text-white outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-amber-400"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border mt-5">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-card"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Edit User Role & Status */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md card rounded-2xl border border-border bg-[#141416] p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Edit2 size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Edit User Account</h3>
                  <p className="text-xs text-foreground-muted">{selectedUser.email}</p>
                </div>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-foreground-muted hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  value={selectedUser.name || ""}
                  onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                  System Role
                </label>
                <select
                  value={selectedUser.role}
                  onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                >
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-foreground-muted uppercase tracking-wider mb-1.5">
                  Account Status
                </label>
                <select
                  value={selectedUser.status}
                  onChange={(e) => setSelectedUser({ ...selectedUser, status: e.target.value })}
                  className="w-full bg-background-elevated border border-border px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none focus:border-primary"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border mt-5">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-card"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagementPage;
