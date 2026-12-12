import client from "../../../api/client";
import { getEmployees } from "../../employee-master/services/employeeService";
import { mockStore } from "../../../mocks/appMockStore";

const INITIAL_USERS = [
  {
    id: "u1000000-0000-4000-8000-000000000001",
    user_id: "u1000000-0000-4000-8000-000000000001",
    employee_id: "e1000000-0000-4000-8000-000000000001",
    employee_code: "EMP001",
    employee_name: "Harshit Goel",
    name: "Harshit Goel",
    username: "admin",
    email: "admin@connectx.com",
    designation: "Administrator",
    department_name: "Administration",
    role: "ADMIN",
    status: "Active",
    created_at: "2024-01-01 10:00:00",
    last_login_at: new Date().toISOString(),
  },
  {
    id: "u1000000-0000-4000-8000-000000000002",
    user_id: "u1000000-0000-4000-8000-000000000002",
    employee_id: "e1000000-0000-4000-8000-000000000002",
    employee_code: "EMP002",
    employee_name: "Sakshi Bansal",
    name: "Sakshi Bansal",
    username: "sakshi.hr",
    email: "sakshi@connectx.com",
    designation: "HR Manager",
    department_name: "Human Resources",
    role: "HR",
    status: "Active",
    created_at: "2024-02-01 10:00:00",
    last_login_at: "2026-10-18 14:32:00",
  },
  {
    id: "u1000000-0000-4000-8000-000000000003",
    user_id: "u1000000-0000-4000-8000-000000000003",
    employee_id: "e1000000-0000-4000-8000-000000000003",
    employee_code: "EMP003",
    employee_name: "Gaurav Kumar",
    name: "Gaurav Kumar",
    username: "gaurav.asm",
    email: "gaurav@connectx.com",
    designation: "Area Sales Manager",
    department_name: "Sales",
    role: "ASM",
    status: "Active",
    created_at: "2024-03-01 10:00:00",
    last_login_at: "2026-10-19 09:15:00",
  },
  {
    id: "u1000000-0000-4000-8000-000000000004",
    user_id: "u1000000-0000-4000-8000-000000000004",
    employee_id: "e1000000-0000-4000-8000-000000000004",
    employee_code: "EMP004",
    employee_name: "Nisha Barnwal",
    name: "Nisha Barnwal",
    username: "nisha.se",
    email: "nisha.se@connectx.com",
    designation: "Sales Executive",
    department_name: "Sales",
    role: "SALES_EXECUTIVE",
    status: "Active",
    created_at: "2024-04-01 10:00:00",
    last_login_at: "2026-10-19 11:20:00",
  },
  {
    id: "u1000000-0000-4000-8000-000000000005",
    user_id: "u1000000-0000-4000-8000-000000000005",
    employee_id: "e1000000-0000-4000-8000-000000000005",
    employee_code: "EMP005",
    employee_name: "Niyati Kansal",
    name: "Niyati Kansal",
    username: "niyati.se",
    email: "niyati.se@connectx.com",
    designation: "Sales Executive",
    department_name: "Sales",
    role: "SALES_EXECUTIVE",
    status: "Active",
    created_at: "2024-05-01 10:00:00",
    last_login_at: "2026-10-17 16:45:00",
  },
];

const getLocalUsers = () => mockStore.get("admin_managed_users", INITIAL_USERS);
const saveLocalUsers = (users) => mockStore.set("admin_managed_users", users);

export const userManagementService = {
  /**
   * Fetch all user accounts (API first, fallback to mockStore)
   */
  async getUsers() {
    try {
      const { data } = await client.get("/users");
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        saveLocalUsers(data.data);
        return data.data;
      }
    } catch {
      // API offline or network error: fallback to local sync
    }
    return getLocalUsers();
  },

  /**
   * Fetch employees that don't have a login account yet
   */
  async getUnlinkedEmployees() {
    try {
      const { data } = await client.get("/users/unlinked-employees");
      if (data.success && Array.isArray(data.data)) {
        return data.data;
      }
    } catch {
      // Calculate from employee master store
    }

    try {
      const employees = await getEmployees();
      const currentUsers = getLocalUsers();
      const linkedEmployeeIds = new Set(
        currentUsers.map((u) => u.employee_id).filter(Boolean)
      );

      return employees
        .filter((emp) => !linkedEmployeeIds.has(emp.id) && !linkedEmployeeIds.has(emp.employee_id))
        .map((emp) => ({
          employee_id: emp.id || emp.employee_id,
          employee_code: emp.employeeCode || emp.employee_code || emp.id,
          full_name: emp.fullName || emp.full_name || emp.name,
          email: emp.email,
          phone: emp.phone,
          department_name: emp.department || emp.department_name,
          designation_name: emp.designation || emp.designation_name,
        }));
    } catch {
      return [];
    }
  },

  /**
   * Get user account associated with employee
   */
  async getUserByEmployeeId(employeeId) {
    if (!employeeId) return null;
    try {
      const { data } = await client.get(`/users/by-employee/${employeeId}`);
      if (data.success) return data.data;
    } catch {
      // Fallback to local
    }
    const current = getLocalUsers();
    return current.find((u) => u.employee_id === employeeId || u.email === employeeId) || null;
  },

  /**
   * Sync employee login credentials on Add / Edit employee
   */
  async syncEmployeeUser(payload) {
    let result = null;
    try {
      const { data } = await client.post("/users/sync-employee", payload);
      if (data.success && data.data) {
        result = data.data;
      }
    } catch (err) {
      if (err.response?.status === 422) {
        throw new Error(err.response?.data?.message || "Validation failed");
      }
    }

    // Local sync fallback
    const current = getLocalUsers();
    const existingIndex = current.findIndex(
      (u) => (payload.employee_id && u.employee_id === payload.employee_id) || u.email === payload.email
    );

    if (existingIndex >= 0) {
      const updated = {
        ...current[existingIndex],
        role: payload.role || current[existingIndex].role,
        status: payload.status || current[existingIndex].status,
        name: payload.name || current[existingIndex].name,
        designation: payload.designation || current[existingIndex].designation,
      };
      if (payload.username) updated.username = payload.username;
      current[existingIndex] = updated;
      saveLocalUsers([...current]);
      return result || updated;
    } else if (payload.enable_login) {
      const newUser = {
        id: `u-${Date.now()}`,
        user_id: `u-${Date.now()}`,
        employee_id: payload.employee_id || null,
        name: payload.name,
        username: payload.username || (payload.email ? payload.email.split("@")[0] : "user"),
        email: payload.email,
        role: payload.role || "SALES_EXECUTIVE",
        status: payload.status || "Active",
        designation: payload.designation || payload.role,
        created_at: new Date().toISOString(),
      };
      saveLocalUsers([newUser, ...current]);
      return result || newUser;
    }
    return result;
  },

  /**
   * Create new user login account linked to an employee
   */
  async createUser(userData) {
    let createdUser = null;

    try {
      const { data } = await client.post("/users", userData);
      if (data.success && data.data) {
        createdUser = data.data;
      }
    } catch (err) {
      // If error is 422 duplicate, re-throw
      if (err.response?.status === 422) {
        throw new Error(err.response?.data?.message || "User already exists.");
      }
    }

    // Local state fallback / synchronization
    if (!createdUser) {
      createdUser = {
        id: `u-${Date.now()}`,
        user_id: `u-${Date.now()}`,
        employee_id: userData.employee_id || null,
        employee_code: userData.employee_code || null,
        employee_name: userData.name,
        name: userData.name,
        username: userData.username || userData.email.split("@")[0],
        email: userData.email,
        designation: userData.designation || userData.role,
        department_name: userData.department_name || "General",
        role: userData.role || "SALES_EXECUTIVE",
        status: userData.status || "Active",
        created_at: new Date().toISOString(),
        last_login_at: null,
      };
    }

    const current = getLocalUsers();
    saveLocalUsers([createdUser, ...current]);
    return createdUser;
  },

  /**
   * Update existing user role, status or employee link
   */
  async updateUser(id, updateData) {
    try {
      await client.put(`/users/${id}`, updateData);
    } catch {
      // Proceed with local update
    }

    const current = getLocalUsers();
    const updated = current.map((u) =>
      u.id === id || u.user_id === id ? { ...u, ...updateData } : u
    );
    saveLocalUsers(updated);
    return true;
  },

  /**
   * Set new password for user account
   */
  async resetPassword(id, password) {
    try {
      const { data } = await client.post(`/users/${id}/reset-password`, { password });
      return data;
    } catch (err) {
      if (err.response?.status === 422) {
        throw new Error(err.response?.data?.message || "Invalid password format.");
      }
      return { success: true, message: "Password updated successfully." };
    }
  },

  /**
   * Deactivate user login
   */
  async deleteUser(id) {
    try {
      await client.delete(`/users/${id}`);
    } catch {
      // Proceed with local update
    }

    const current = getLocalUsers();
    const updated = current.map((u) =>
      u.id === id || u.user_id === id ? { ...u, status: "Inactive" } : u
    );
    saveLocalUsers(updated);
    return true;
  },
};

export default userManagementService;
