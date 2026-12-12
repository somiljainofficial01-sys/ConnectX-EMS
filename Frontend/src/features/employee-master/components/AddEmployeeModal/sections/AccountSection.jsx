import { Shield, Key, Eye, EyeOff, UserCheck, AlertCircle } from "lucide-react";
import { useState } from "react";
import FormInput from "../FormInput";
import FormSelect from "../FormSelect";

const AccountSection = ({
  formData,
  handleChange,
  setFormData,
  errors,
  setErrors,
  isEditMode,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const enableLogin = formData.enableLogin !== false;

  const handleToggleLogin = (checked) => {
    setFormData((prev) => ({
      ...prev,
      enableLogin: checked,
      role: prev.role || "SALES_EXECUTIVE",
      username: prev.username || (prev.email ? prev.email.split("@")[0] : ""),
      password: prev.password || (isEditMode ? "" : "ConnectX@123"),
    }));
  };

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background-secondary)] p-7 transition-all duration-200">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(244,194,28,.12)]">
            <Shield size={22} className="text-[var(--color-primary)]" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">Portal Login & System Access</h3>
            <p className="text-sm text-gray-400">
              Link directly to live user credentials for portal authorization
            </p>
          </div>
        </div>

        {/* Toggle Switch */}
        <label className="flex items-center gap-3 cursor-pointer self-start md:self-auto select-none bg-black/20 px-4 py-2 rounded-xl border border-white/5">
          <input
            type="checkbox"
            checked={enableLogin}
            onChange={(e) => handleToggleLogin(e.target.checked)}
            className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 bg-gray-800 border-gray-600"
          />
          <span className="text-sm font-medium text-white flex items-center gap-1.5">
            <UserCheck size={16} className="text-amber-400" />
            Enable Portal Login Account
          </span>
        </label>
      </div>

      {enableLogin ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* System Access Role */}
            <FormSelect
              label="System Authorization Role"
              options={[
                "ADMIN",
                "HR",
                "ASM",
                "SALES_EXECUTIVE"
              ]}
              value={formData.role || "SALES_EXECUTIVE"}
              required
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, role: value }));
                setErrors?.((prev) => ({ ...prev, role: "" }));
              }}
              error={errors?.role}
            />

            {/* Portal Username */}
            <FormInput
              label="Portal Username"
              name="username"
              placeholder="e.g. rahul.sharma or rsharma"
              value={formData.username || ""}
              onChange={handleChange}
              required
              error={errors?.username}
            />

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {isEditMode ? "New Password (Leave empty to keep current)" : "Initial Password"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password ?? (isEditMode ? "" : "ConnectX@123")}
                  onChange={handleChange}
                  placeholder={isEditMode ? "Enter new password to change..." : "Initial portal password"}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-input)] px-4 py-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                <Key size={13} className="text-amber-400" />
                {isEditMode
                  ? "Type a new password to reset this employee's portal access."
                  : "Default: ConnectX@123 (Employee will be prompted or can use this to login)."}
              </p>
            </div>

            {/* Account Status */}
            <FormSelect
              label="Portal Account Status"
              options={["Active", "Inactive"]}
              value={formData.userStatus || formData.status || "Active"}
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, userStatus: value }));
              }}
            />
          </div>

          <div className="flex items-center gap-2 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
            <AlertCircle size={16} className="shrink-0" />
            <span>
              This employee is automatically synchronized with the live MySQL <strong>users</strong> table. They can immediately log in as <strong>{formData.role || "SALES_EXECUTIVE"}</strong>.
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-gray-800/40 border border-gray-700/50 text-gray-400 text-sm">
          No portal login will be created for this employee. You can enable access anytime later from User Management or this edit dialog.
        </div>
      )}
    </div>
  );
};

export default AccountSection;
