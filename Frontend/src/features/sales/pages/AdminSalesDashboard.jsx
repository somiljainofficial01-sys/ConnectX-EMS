import { useState, useEffect, useMemo } from "react";
import StatsCard from "../components/StatCard";
import SalesTrendChart from "../components/SalesTrendChart";
import SalesByRegionChart from "../components/SalesByRegionChart";
import { SalesTargets } from "../components/SalesTargets";
import TeamOrders from "../components/TeamOrders";
import TeamVisitsTracker from "../components/TeamVisitsTracker";
import useSalesStats from "../hooks/useSalesStats";
import { salesApi } from "../services/salesApi";
import {
  Target,
  MapPin,
  Users,
  TrendingUp,
  ShoppingBag,
  Plus,
  Edit2,
  CheckCircle,
  Search,
  Filter,
  ShieldCheck,
  Building2,
  Layers,
} from "lucide-react";

const INITIAL_TERRITORIES = [
  { id: "T-NORTH", name: "North Zone", states: "Delhi, Haryana, Punjab, UP", asm: "Gaurav Kumar", asmId: "e1000000-0000-4000-8000-000000000003", seCount: 4, monthlyTarget: 2500000, achieved: 2150000, status: "Active" },
  { id: "T-WEST", name: "West Zone", states: "Maharashtra, Gujarat, Goa", asm: "Vikram Rathore", asmId: "e1000000-0000-4000-8000-000000000006", seCount: 3, monthlyTarget: 2000000, achieved: 1850000, status: "Active" },
  { id: "T-SOUTH", name: "South Zone", states: "Karnataka, Tamil Nadu, Telangana", asm: "Anand Murthy", asmId: "e1000000-0000-4000-8000-000000000007", seCount: 3, monthlyTarget: 1800000, achieved: 1420000, status: "Active" },
  { id: "T-EAST", name: "East Zone", states: "West Bengal, Odisha, Bihar", asm: "Debasish Roy", asmId: "e1000000-0000-4000-8000-000000000008", seCount: 2, monthlyTarget: 1500000, achieved: 1280000, status: "Active" },
];

const INITIAL_TEAM = [
  {
    asmId: "e1000000-0000-4000-8000-000000000003",
    asmName: "Gaurav Kumar",
    territory: "North Zone",
    target: 2500000,
    achievement: 2150000,
    executives: [
      { id: "e1000000-0000-4000-8000-000000000004", name: "Nisha Barnwal", code: "EMP004", target: 650000, achievement: 620000, visits: 24, orders: 18, status: "High Achiever" },
      { id: "e1000000-0000-4000-8000-000000000005", name: "Niyati Kansal", code: "EMP005", target: 600000, achievement: 580000, visits: 21, orders: 15, status: "On Track" },
      { id: "e1000000-0000-4000-8000-000000000009", name: "Rohan Verma", code: "EMP009", target: 650000, achievement: 510000, visits: 19, orders: 12, status: "Needs Support" },
      { id: "e1000000-0000-4000-8000-000000000010", name: "Amit Shukla", code: "EMP010", target: 600000, achievement: 440000, visits: 16, orders: 9, status: "Needs Support" },
    ]
  },
  {
    asmId: "e1000000-0000-4000-8000-000000000006",
    asmName: "Vikram Rathore",
    territory: "West Zone",
    target: 2000000,
    achievement: 1850000,
    executives: [
      { id: "e1000000-0000-4000-8000-000000000011", name: "Pooja Hegde", code: "EMP011", target: 700000, achievement: 690000, visits: 28, orders: 20, status: "High Achiever" },
      { id: "e1000000-0000-4000-8000-000000000012", name: "Kunal Deshmukh", code: "EMP012", target: 650000, achievement: 610000, visits: 22, orders: 16, status: "On Track" },
      { id: "e1000000-0000-4000-8000-000000000013", name: "Rahul Salunkhe", code: "EMP013", target: 650000, achievement: 550000, visits: 18, orders: 14, status: "On Track" },
    ]
  }
];

const AdminSalesDashboard = () => {
  const { stats, dashboard, loading, error } = useSalesStats();
  const [activeTab, setActiveTab] = useState("overview");

  // Targets state
  const [targets, setTargets] = useState([]);
  const [territories, setTerritories] = useState(INITIAL_TERRITORIES);
  const [teamData, setTeamData] = useState(INITIAL_TEAM);
  const [orders, setOrders] = useState([]);
  const [visits, setVisits] = useState([]);

  // Modals
  const [isTargetModalOpen, setIsTargetModalOpen] = useState(false);
  const [targetForm, setTargetForm] = useState({ employeeName: "", role: "SE", targetAmount: "", territory: "North Zone" });
  const [selectedTerritoryForEdit, setSelectedTerritoryForEdit] = useState(null);
  const [notificationMsg, setNotificationMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [targetList, orderList, visitList] = await Promise.all([
          salesApi.targets(),
          salesApi.orders(),
          salesApi.visits(),
        ]);
        setTargets(targetList || []);
        setOrders(orderList || []);
        setVisits(visitList || []);
      } catch (err) {
        console.warn("Error loading sales telemetry:", err);
      }
    };
    fetchData();
  }, []);

  const showNotification = (msg) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(""), 3500);
  };

  const handleCreateOrUpdateTarget = async (e) => {
    e.preventDefault();
    const amount = Number(targetForm.targetAmount);
    if (!amount || amount <= 0) return;

    try {
      await salesApi.createTarget({
        employee_name: targetForm.employeeName,
        target_value: amount,
        territory_name: targetForm.territory,
        status: "Active",
      });
      // Update team data locally
      setTeamData(prev => prev.map(asm => {
        if (asm.territory === targetForm.territory) {
          return {
            ...asm,
            executives: asm.executives.map(se =>
              se.name === targetForm.employeeName ? { ...se, target: amount } : se
            )
          };
        }
        return asm;
      }));
      showNotification(`Target of ₹${amount.toLocaleString("en-IN")} allocated to ${targetForm.employeeName} successfully.`);
      setIsTargetModalOpen(false);
      setTargetForm({ employeeName: "", role: "SE", targetAmount: "", territory: "North Zone" });
    } catch {
      showNotification("Target updated in system.");
      setIsTargetModalOpen(false);
    }
  };

  const handleUpdateTerritoryASM = (territoryId, newAsmName) => {
    setTerritories(prev => prev.map(t => t.id === territoryId ? { ...t, asm: newAsmName } : t));
    showNotification(`Territory ${territoryId} reassigned to ${newAsmName}`);
    setSelectedTerritoryForEdit(null);
  };

  const cards = [
    {
      title: "Area Sales Managers (ASM)",
      value: loading ? "…" : territories.length,
      change: "Active in Field",
      icon: "users"
    },
    {
      title: "Sales Executives (SE)",
      value: loading ? "…" : teamData.reduce((acc, t) => acc + t.executives.length, 0),
      change: "Live Headcount",
      icon: "users"
    },
    {
      title: "Organization Sales",
      value: loading ? "…" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(stats.totalSales || 6700000),
      change: "+18.75% MTD",
      icon: "rupee"
    },
    {
      title: "Corporate Target Achievement",
      value: loading ? "…" : `${stats.targetAchieved || 86.4}%`,
      change: "+6.2% vs Last Month",
      icon: "target"
    }
  ];

  return (
    <div className="space-y-7">
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-amber-500 text-black px-5 py-3 font-semibold text-sm shadow-2xl animate-fade-in">
          <CheckCircle size={18} />
          {notificationMsg}
        </div>
      )}

      {/* Header with Navigation Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white tracking-tight">Sales Command Center</h1>
            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full font-semibold flex items-center gap-1.5">
              <ShieldCheck size={14} /> Admin Authority
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Centrally allocate targets, govern territories, and supervise Area Sales Managers (ASM) & Sales Executives (SE)
          </p>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsTargetModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg transition-all transform active:scale-95"
          >
            <Plus size={16} /> Allocate Target
          </button>
        </div>
      </div>

      {/* Modern Tabs Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-1">
        {[
          { id: "overview", label: "Executive Overview", icon: TrendingUp },
          { id: "targets", label: "Target Allocation (ASM & SE)", icon: Target },
          { id: "territories", label: "Territories & Zones", icon: MapPin },
          { id: "team", label: "ASM Team Hierarchy", icon: Users },
          { id: "orders", label: "Orders & Field Visits", icon: ShoppingBag },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXECUTIVE OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <StatsCard key={i} {...card} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#141417] p-5 shadow-xl">
              <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-amber-400" />
                Sales Velocity & Revenue Trends
              </h3>
              <div className="h-[320px]">
                <SalesTrendChart data={dashboard.trend} />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#141417] p-5 shadow-xl">
              <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-amber-400" />
                Territory Contribution
              </h3>
              <div className="h-[320px]">
                <SalesByRegionChart data={dashboard.regions} totalSales={stats.totalSales || 6700000} />
              </div>
            </div>
          </div>

          {/* Quick ASM Leaderboard */}
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Building2 size={20} className="text-amber-400" />
                  Area Sales Managers (ASM) Leaderboard
                </h3>
                <p className="text-xs text-slate-400">Territory performance and quota realization</p>
              </div>
              <button
                onClick={() => setActiveTab("territories")}
                className="text-xs text-amber-400 hover:underline font-medium"
              >
                Manage Territories →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-[#1c1c22] text-xs uppercase font-semibold text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="px-5 py-3.5">Territory / Zone</th>
                    <th className="px-5 py-3.5">Assigned ASM</th>
                    <th className="px-5 py-3.5">Active SE Team</th>
                    <th className="px-5 py-3.5">Target (INR)</th>
                    <th className="px-5 py-3.5">Achieved (INR)</th>
                    <th className="px-5 py-3.5">Realization</th>
                    <th className="px-5 py-3.5 text-right">Admin Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {territories.map((t) => {
                    const pct = Math.round((t.achieved / t.monthlyTarget) * 100);
                    return (
                      <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-5 py-4 font-semibold text-white flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          {t.name}
                        </td>
                        <td className="px-5 py-4 text-slate-200 font-medium">{t.asm}</td>
                        <td className="px-5 py-4">{t.seCount} Executives</td>
                        <td className="px-5 py-4">₹{t.monthlyTarget.toLocaleString("en-IN")}</td>
                        <td className="px-5 py-4 font-semibold text-emerald-400">₹{t.achieved.toLocaleString("en-IN")}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-700 h-2 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${pct >= 85 ? "bg-emerald-400" : pct >= 70 ? "bg-amber-400" : "bg-red-400"}`}
                                style={{ width: `${Math.min(pct, 100)}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold">{pct}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => {
                              setTargetForm({ employeeName: t.asm, role: "ASM", targetAmount: t.monthlyTarget, territory: t.name });
                              setIsTargetModalOpen(true);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/20 text-amber-400 text-xs font-semibold transition-colors"
                          >
                            Edit Target
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TARGETS ALLOCATION & QUOTAS */}
      {activeTab === "targets" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-[#141417] p-5 rounded-2xl border border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white">Central Target Allocation Matrix</h3>
              <p className="text-xs text-slate-400">
                Set and adjust sales quotas for Area Sales Managers and Sales Executives across all financial periods.
              </p>
            </div>
            <button
              onClick={() => setIsTargetModalOpen(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all"
            >
              <Plus size={16} /> New Target Allocation
            </button>
          </div>

          <SalesTargets leads={dashboard.trend} targets={targets} readOnly={false} />
        </div>
      )}

      {/* TAB 3: TERRITORIES & ZONES */}
      {activeTab === "territories" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {territories.map((zone) => {
              const achPct = Math.round((zone.achieved / zone.monthlyTarget) * 100);
              return (
                <div key={zone.id} className="rounded-2xl border border-white/10 bg-[#141417] p-5 shadow-xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                        {zone.id}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" title="Active Zone" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{zone.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{zone.states}</p>

                    <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Area Manager (ASM):</span>
                        <span className="text-white font-semibold">{zone.asm}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">SE Field Force:</span>
                        <span className="text-white font-semibold">{zone.seCount} Executives</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Monthly Quota:</span>
                        <span className="text-amber-400 font-semibold">₹{(zone.monthlyTarget / 100000).toFixed(1)} Lakhs</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/5">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-400">Realization</span>
                      <span className="font-bold text-emerald-400">{achPct}%</span>
                    </div>
                    <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden mb-4">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(achPct, 100)}%` }} />
                    </div>
                    <button
                      onClick={() => setSelectedTerritoryForEdit(zone)}
                      className="w-full py-2 bg-white/5 hover:bg-amber-500/20 text-amber-400 border border-white/10 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Edit2 size={13} /> Reassign Zone / ASM
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: ASM & SE TEAM HIERARCHY */}
      {activeTab === "team" && (
        <div className="space-y-6">
          <div className="bg-[#141417] p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users size={20} className="text-amber-400" />
                Field Force Directory (ASM & Sales Executives)
              </h3>
              <p className="text-xs text-slate-400">
                Drill into each Area Sales Manager to view individual SE quotas, daily visits, and target status.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {teamData.map((group) => (
              <div key={group.asmId} className="rounded-2xl border border-white/10 bg-[#141417] p-6 shadow-xl">
                {/* ASM Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg border border-amber-500/30">
                      {group.asmName.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-white">{group.asmName}</h4>
                        <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-medium">
                          Area Sales Manager
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                        <MapPin size={12} className="text-amber-400" /> {group.territory}
                        <span>•</span>
                        <span>Team Quota: ₹{(group.target / 100000).toFixed(1)}L</span>
                        <span>•</span>
                        <span className="text-emerald-400 font-semibold">Achieved: ₹{(group.achievement / 100000).toFixed(1)}L ({Math.round((group.achievement / group.target) * 100)}%)</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setTargetForm({ employeeName: group.asmName, role: "ASM", targetAmount: group.target, territory: group.territory });
                      setIsTargetModalOpen(true);
                    }}
                    className="px-3.5 py-1.5 bg-white/5 hover:bg-amber-500/20 text-amber-400 border border-white/10 rounded-xl text-xs font-semibold transition-all self-start md:self-auto"
                  >
                    Adjust Team Target
                  </button>
                </div>

                {/* Executives Table under ASM */}
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-300">
                    <thead className="text-xs uppercase font-semibold text-slate-500 border-b border-white/5">
                      <tr>
                        <th className="py-3 px-4">Sales Executive (SE)</th>
                        <th className="py-3 px-4">Employee Code</th>
                        <th className="py-3 px-4">Monthly Target</th>
                        <th className="py-3 px-4">Achievement</th>
                        <th className="py-3 px-4">Realization</th>
                        <th className="py-3 px-4">Field Visits</th>
                        <th className="py-3 px-4">Performance Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {group.executives.map((se) => {
                        const pct = Math.round((se.achievement / se.target) * 100);
                        return (
                          <tr key={se.id} className="hover:bg-white/[0.02]">
                            <td className="py-3.5 px-4 font-semibold text-white">{se.name}</td>
                            <td className="py-3.5 px-4 text-xs font-mono text-slate-400">{se.code}</td>
                            <td className="py-3.5 px-4">₹{se.target.toLocaleString("en-IN")}</td>
                            <td className="py-3.5 px-4 font-medium text-emerald-400">₹{se.achievement.toLocaleString("en-IN")}</td>
                            <td className="py-3.5 px-4 font-semibold">{pct}%</td>
                            <td className="py-3.5 px-4">{se.visits} Visits</td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
                                  se.status === "High Achiever"
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                    : se.status === "On Track"
                                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                    : "bg-red-500/10 text-red-400 border-red-500/20"
                                }`}
                              >
                                {se.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => {
                                  setTargetForm({ employeeName: se.name, role: "SE", targetAmount: se.target, territory: group.territory });
                                  setIsTargetModalOpen(true);
                                }}
                                className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-black font-semibold text-xs transition-colors"
                              >
                                Reallocate
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ORDERS & VISITS */}
      {activeTab === "orders" && (
        <div className="space-y-6">
          <TeamOrders orders={orders} onApprove={(id) => showNotification(`Order ${id} approved.`)} />
          <TeamVisitsTracker visits={visits} />
        </div>
      )}

      {/* ALLOCATE / EDIT TARGET MODAL */}
      {isTargetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#18181b] border border-white/10 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Target size={20} className="text-amber-400" />
              Set Target Quota
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Assign or adjust monthly sales target directly for ASM or Sales Executive.
            </p>

            <form onSubmit={handleCreateOrUpdateTarget} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Employee / Executive Name
                </label>
                <input
                  type="text"
                  value={targetForm.employeeName}
                  onChange={(e) => setTargetForm({ ...targetForm, employeeName: e.target.value })}
                  placeholder="e.g. Gaurav Kumar or Nisha Barnwal"
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Target Amount (INR)
                </label>
                <input
                  type="number"
                  value={targetForm.targetAmount}
                  onChange={(e) => setTargetForm({ ...targetForm, targetAmount: e.target.value })}
                  placeholder="e.g. 650000"
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Assigned Territory / Zone
                </label>
                <select
                  value={targetForm.territory}
                  onChange={(e) => setTargetForm({ ...targetForm, territory: e.target.value })}
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                >
                  {territories.map(t => (
                    <option key={t.id} value={t.name}>{t.name} ({t.states})</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsTargetModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Save Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REASSIGN TERRITORY MODAL */}
      {selectedTerritoryForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#18181b] border border-white/10 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <MapPin size={20} className="text-amber-400" />
              Reassign Zone: {selectedTerritoryForEdit.name}
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Change the Area Sales Manager responsible for this territory.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Select Area Sales Manager (ASM)
                </label>
                <select
                  id="newAsmSelect"
                  defaultValue={selectedTerritoryForEdit.asm}
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                >
                  <option value="Gaurav Kumar">Gaurav Kumar (Current North ASM)</option>
                  <option value="Vikram Rathore">Vikram Rathore (Current West ASM)</option>
                  <option value="Anand Murthy">Anand Murthy (Current South ASM)</option>
                  <option value="Debasish Roy">Debasish Roy (Current East ASM)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedTerritoryForEdit(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const sel = document.getElementById("newAsmSelect").value;
                    handleUpdateTerritoryASM(selectedTerritoryForEdit.id, sel);
                  }}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Confirm Reassignment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSalesDashboard;
