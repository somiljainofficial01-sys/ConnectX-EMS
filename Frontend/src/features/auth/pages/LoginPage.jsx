import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Users,
  Clock,
  Briefcase,
  Layers,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import authService from "../services/authService";
import { validateLogin } from "../config/validationRules";
import { ROUTES } from "../../../routes/routes";
import useAuth from "../hooks/useAuth";

const CAPABILITIES = [
  {
    icon: Users,
    title: "Employee Master",
    desc: "Lifecycle, profiles, and organization hierarchy",
  },
  {
    icon: Clock,
    title: "Attendance & Leaves",
    desc: "Real-time shifts, geo-checkin & approvals",
  },
  {
    icon: Layers,
    title: "Payroll & Payslips",
    desc: "Automated calculations, tax slabs & instant PDFs",
  },
  {
    icon: Briefcase,
    title: "Field Sales Operations",
    desc: "Territory targets, client visits & pipeline tracking",
  },
];

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateLogin({
      email,
      password,
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    const response = await authService.login({ email, password });

    setLoading(false);

    if (!response.success) {
      setError(response.message || "Invalid email or password. Please try again.");
      return;
    }

    login(response.user, response.token, rememberMe);
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-[#0e0e10] text-slate-100 grid grid-cols-1 lg:grid-cols-12 relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black">
      {/* Background Ambient Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* LEFT SECTION - Brand Showcase (7 Cols on LG) */}
      <div className="relative hidden lg:flex lg:col-span-7 flex-col justify-between p-12 xl:p-16 border-r border-white/5 bg-gradient-to-br from-[#121215] via-[#101013] to-[#0c0c0e]">
        {/* Subtle patterned overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Top Header & Brand */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="ConnectX EMS"
              className="h-11 w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(244,194,28,0.25)]"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Enterprise Live Cloud
          </div>
        </div>

        {/* Middle Value Proposition */}
        <div className="relative z-10 max-w-xl my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles size={14} className="text-amber-400" />
            Unified Workforce Intelligence
          </div>

          <h1 className="text-4xl xl:text-5xl font-black text-white leading-[1.12] tracking-tight mb-5">
            Empower your organization with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              intelligent management.
            </span>
          </h1>

          <p className="text-slate-400 text-base leading-relaxed mb-10">
            A centralized, high-performance platform uniting employee records, real-time
            attendance, automated payroll pipelines, and granular sales performance tracking.
          </p>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-2 gap-4">
            {CAPABILITIES.map((item) => (
              <div
                key={item.title}
                className="group p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-amber-400/30 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-105 transition-transform">
                  <item.icon size={18} />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust & Security Banner */}
        <div className="relative z-10 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck size={15} className="text-amber-400" />
              Role-Based Access (RBAC)
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <CheckCircle2 size={15} className="text-emerald-400" />
              256-Bit TLS Encryption
            </span>
          </div>
          <span>&copy; {new Date().getFullYear()} ConnectX EMS Pvt. Ltd.</span>
        </div>
      </div>

      {/* RIGHT SECTION - Login Card (5 Cols on LG) */}
      <div className="relative lg:col-span-5 flex flex-col justify-center items-center p-6 sm:p-10 md:p-14 bg-[#0e0e10]">
        <div className="w-full max-w-md mx-auto">
          {/* Mobile Header (Hidden on LG) */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="ConnectX EMS" className="h-10 w-auto" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-300 text-[11px] font-semibold border border-amber-400/20">
              Live Cloud
            </div>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
              Sign In to Your Account
            </h2>
            <p className="text-sm text-slate-400">
              Enter your registered organizational credentials to access your dashboard.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div
              className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-sm flex items-start gap-3 animate-fadeIn"
              role="alert"
            >
              <AlertCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
              <div className="leading-snug">{error}</div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2"
              >
                Work Email or Username
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#151518] border border-white/10 pl-11 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-slate-500 font-medium outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-200"
                  placeholder="admin@connectx.com or admin"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-bold text-slate-300 uppercase tracking-wider"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#151518] border border-white/10 pl-11 pr-11 py-3.5 rounded-xl text-sm text-white placeholder-slate-500 font-medium outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-200"
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-400 p-1 rounded-md transition-colors"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-slate-400 font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-white/20 bg-[#151518] text-amber-400 accent-amber-400 focus:ring-amber-400/30 cursor-pointer"
                />
                Remember this device
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide text-black bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 active:scale-[0.99] shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In to Portal <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Security Assurance Badge */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
              <ShieldCheck size={14} className="text-slate-400" />
              Authorized corporate personnel only &middot; Encrypted session
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
