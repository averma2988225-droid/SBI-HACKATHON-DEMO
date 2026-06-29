"use client";

import { useState } from "react";
import {
  Home,
  LayoutDashboard,
  Settings,
  FileText,
  Calendar,
  MessageSquare,
  Search,
  Bell,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  IndianRupee,
  CreditCard,
  ShieldCheck,
  Lightbulb,
  Landmark,
  BarChart3,
  Info,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

/* ─── Data ─── */
const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: Settings, label: "Settings", active: false },
  { icon: FileText, label: "Reports", active: false },
  { icon: Calendar, label: "My Events", active: false },
  { icon: MessageSquare, label: "Comments", active: false },
];

const bottomNavItems = [
  { icon: Settings, label: "Settings" },
  { icon: CreditCard, label: "My Cards" },
];

const chartData = [
  { month: "Jan", amount: 820 },
  { month: "Feb", amount: 1100 },
  { month: "Mar", amount: 950 },
  { month: "Apr", amount: 1350 },
  { month: "May", amount: 780 },
  { month: "Jun", amount: 1200 },
  { month: "Jul", amount: 680 },
  { month: "Aug", amount: 1450 },
  { month: "Sep", amount: 920 },
  { month: "Oct", amount: 1100 },
  { month: "Nov", amount: 870 },
  { month: "Dec", amount: 1300 },
];

const spendingCategories = [
  { name: "Food & Dining", amount: 12500, percentage: 35, color: "#0ea5e9" },
  { name: "Shopping", amount: 8200, percentage: 23, color: "#6366f1" },
  { name: "Utilities", amount: 6800, percentage: 19, color: "#f59e0b" },
  { name: "Transport", amount: 5100, percentage: 14, color: "#10b981" },
  { name: "Entertainment", amount: 3200, percentage: 9, color: "#f43f5e" },
];

const insights = [
  {
    type: "spending",
    badge: "Spending",
    badgeColor: "bg-amber-100 text-amber-700",
    text: "Your food & dining expenses increased by 23% this month. Consider setting a weekly budget to optimize spending.",
    date: "Jun 28",
  },
  {
    type: "savings",
    badge: "Savings",
    badgeColor: "bg-emerald-100 text-emerald-700",
    text: "Great job! You saved 18% of your income this month — that's ₹16,200 more than last month's savings.",
    date: "Jun 26",
  },
  {
    type: "investment",
    badge: "Investment",
    badgeColor: "bg-blue-100 text-blue-700",
    text: "Consider investing in SBI Mutual Funds — your idle balance of ₹2,40,000 could earn up to 12% annually.",
    date: "Jun 24",
  },
  {
    type: "alert",
    badge: "Alert",
    badgeColor: "bg-red-100 text-red-700",
    text: "Your credit card bill of ₹15,600 is due on July 5th. Pay early to maintain your excellent score.",
    date: "Jun 22",
  },
];

/* ─── Custom Tooltip for Chart ─── */
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p style={{ fontWeight: 600, marginBottom: 2 }}>{label}</p>
        <p style={{ color: "#0ea5e9" }}>₹{payload[0].value.toLocaleString("en-IN")}</p>
      </div>
    );
  }
  return null;
}

/* ─── Health Score Gauge (SVG) ─── */
function HealthGauge({ score }: { score: number }) {
  const radius = 70;
  const strokeWidth = 14;
  const circumference = Math.PI * radius;
  const percentage = score / 100;
  const offset = circumference * (1 - percentage);

  return (
    <div className="gauge-wrapper">
      <svg width="200" height="120" viewBox="0 0 200 120">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="25%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="75%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        {/* Background arc */}
        <path
          d="M 20 110 A 80 80 0 0 1 180 110"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Foreground arc */}
        <path
          d="M 20 110 A 80 80 0 0 1 180 110"
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.5s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {/* Score text */}
        <text
          x="100"
          y="90"
          textAnchor="middle"
          className="gauge-score-text"
          fill="#0f172a"
          fontSize="36"
          fontWeight="700"
        >
          {score}
        </text>
        <text
          x="100"
          y="108"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="11"
          fontWeight="500"
        >
          out of 100
        </text>
        {/* Min / Max */}
        <text x="18" y="118" fill="#94a3b8" fontSize="10">
          0
        </text>
        <text x="176" y="118" fill="#94a3b8" fontSize="10">
          100
        </text>
      </svg>
    </div>
  );
}

/* ─── Main Dashboard Component ─── */
export default function SBIDashboard() {
  const [activeNav, setActiveNav] = useState("Home");

  return (
    <div className="dashboard-root">
      {/* ─── Sidebar ─── */}
      <aside className="sidebar">
        <div className="sidebar-top">
          {/* SBI Logo */}
          <div className="sbi-logo-wrapper">
            <div className="sbi-logo-icon">
              <Landmark size={22} strokeWidth={2.2} />
            </div>
            <span className="sbi-logo-text">SBI</span>
          </div>

          {/* Nav Links */}
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`sidebar-nav-item ${activeNav === item.label ? "active" : ""}`}
                onClick={() => setActiveNav(item.label)}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Nav */}
        <div className="sidebar-bottom">
          {bottomNavItems.map((item) => (
            <button
              key={item.label}
              className="sidebar-nav-item"
              onClick={() => setActiveNav(item.label)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* ─── Main Content ─── */}
      <div className="main-content">
        {/* Header Bar */}
        <header className="top-header">
          <div className="header-brand">
            <h1 className="header-brand-text">SBI FINANCIAL DASHBOARD</h1>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search here..." className="search-input" />
            </div>
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>
            <div className="user-avatar">
              <span>RS</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-content">
          {/* Title Section */}
          <div className="page-title-section">
            <div>
              <h2 className="page-heading">A compact view</h2>
              <p className="page-subheading">
                Everything you need to track your balance, spending, and financial health — all in one dashboard.
              </p>
            </div>
            <div className="couline-card">
              <div className="couline-content">
                <span className="couline-title">Quick Actions</span>
                <span className="couline-subtitle">Transfer, Pay bills & More</span>
              </div>
              <ChevronRight size={20} />
            </div>
          </div>

          {/* ─── Top Metrics Row ─── */}
          <div className="metrics-row">
            <div className="metric-card">
              <div className="metric-icon-wrap blue">
                <IndianRupee size={20} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Total Balance</span>
                <span className="metric-value">₹5,75,001</span>
                <span className="metric-change positive">
                  <TrendingUp size={13} /> +12.5%
                </span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon-wrap green">
                <Wallet size={20} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Monthly Income</span>
                <span className="metric-value">₹90,000</span>
                <span className="metric-change positive">
                  <TrendingUp size={13} /> +8.2%
                </span>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon-wrap cyan">
                <PiggyBank size={20} />
              </div>
              <div className="metric-info">
                <span className="metric-label">Savings Rate</span>
                <span className="metric-value">77%</span>
                <span className="metric-change positive">
                  <TrendingUp size={13} /> +5.1%
                </span>
              </div>
            </div>
          </div>

          {/* ─── Main Grid ─── */}
          <div className="dashboard-grid">
            {/* Financial Health Score */}
            <div className="card health-card">
              <div className="card-header">
                <h3>Financial Health Score</h3>
                <div className="info-badge">
                  <Info size={14} />
                </div>
              </div>
              <div className="health-body">
                <HealthGauge score={100} />
                <div className="health-badge-row">
                  <span className="health-badge excellent">Excellent</span>
                </div>
                <div className="health-metrics">
                  <div className="health-metric-item">
                    <div className="health-metric-header">
                      <span>Savings Rate</span>
                      <span className="health-metric-val">77%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill cyan" style={{ width: "77%" }} />
                    </div>
                  </div>
                  <div className="health-metric-item">
                    <div className="health-metric-header">
                      <span>Debt-to-Income</span>
                      <span className="health-metric-val">24%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill teal" style={{ width: "24%" }} />
                    </div>
                  </div>
                  <div className="health-metric-item">
                    <div className="health-metric-header">
                      <span>Credit Utilization</span>
                      <span className="health-metric-val">31%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill blue" style={{ width: "31%" }} />
                    </div>
                  </div>
                </div>
                <p className="health-insight">
                  <Lightbulb size={14} />
                  Your financial health is excellent. Keep maintaining low credit utilization.
                </p>
              </div>
            </div>

            {/* Monthly Breakdown Chart */}
            <div className="card chart-card">
              <div className="card-header">
                <h3>Monthly Breakdown</h3>
                <button className="view-all-btn">View All →</button>
              </div>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={chartData} barCategoryGap="20%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 12 }}
                      tickFormatter={(v) => `₹${v}`}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(14,165,233,0.06)" }} />
                    <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={32}>
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={index === 7 ? "#0369a1" : "#38bdf8"}
                          opacity={index === 7 ? 1 : 0.75}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="chart-legend">
                <span className="legend-dot blue" /> Income
                <span className="legend-dot cyan" style={{ marginLeft: 16 }} /> Expenses
                <span className="legend-dot amber" style={{ marginLeft: 16 }} /> Savings
              </div>
            </div>

            {/* Account Status Cards */}
            <div className="card account-card">
              <div className="card-header">
                <h3>Savings Account</h3>
                <span className="status-badge strong">Strong</span>
              </div>
              <div className="account-body">
                <div className="account-detail">
                  <span className="account-label">Account Holder</span>
                  <span className="account-value">Rahul Sharma</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Account Number</span>
                  <span className="account-value">XXXX XXXX 4521</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Balance</span>
                  <span className="account-value highlight">₹4,25,001</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Branch</span>
                  <span className="account-value">Mumbai — Andheri West</span>
                </div>
                <div className="account-health-mini">
                  <ShieldCheck size={16} />
                  <span>Health Score: <strong>96/100</strong></span>
                </div>
              </div>
            </div>

            <div className="card account-card">
              <div className="card-header">
                <h3>Current Account</h3>
                <span className="status-badge stable">Stable</span>
              </div>
              <div className="account-body">
                <div className="account-detail">
                  <span className="account-label">Account Holder</span>
                  <span className="account-value">Rahul Sharma</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Account Number</span>
                  <span className="account-value">XXXX XXXX 8734</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Balance</span>
                  <span className="account-value highlight">₹1,50,000</span>
                </div>
                <div className="account-detail">
                  <span className="account-label">Branch</span>
                  <span className="account-value">Mumbai — Bandra East</span>
                </div>
                <div className="account-health-mini">
                  <ShieldCheck size={16} />
                  <span>Health Score: <strong>88/100</strong></span>
                </div>
              </div>
            </div>

            {/* Spending by Category */}
            <div className="card spending-card">
              <div className="card-header">
                <h3>Spending by Category</h3>
                <span className="card-header-sub">This month</span>
              </div>
              <div className="spending-list">
                {spendingCategories.map((cat) => (
                  <div key={cat.name} className="spending-item">
                    <div className="spending-item-header">
                      <span className="spending-name">
                        <span className="spending-dot" style={{ background: cat.color }} />
                        {cat.name}
                      </span>
                      <span className="spending-amount">₹{cat.amount.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${cat.percentage}%`, background: cat.color }}
                      />
                    </div>
                  </div>
                ))}
                <div className="spending-total">
                  <span>Total Spending</span>
                  <span className="spending-total-val">₹35,800</span>
                </div>
              </div>
            </div>

            {/* Latest Insights */}
            <div className="card insights-card">
              <div className="card-header">
                <h3>Latest Insights</h3>
                <BarChart3 size={18} className="header-icon" />
              </div>
              <div className="insights-list">
                {insights.map((item, i) => (
                  <div key={i} className="insight-item">
                    <div className="insight-content">
                      <span className={`insight-badge ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                      <p className="insight-text">{item.text}</p>
                    </div>
                    <span className="insight-date">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Bottom Summary Bar ─── */}
          <div className="summary-bar">
            <div className="summary-item">
              <div className="summary-icon">
                <BarChart3 size={20} />
              </div>
              <div className="summary-info">
                <span className="summary-label">Total Assets</span>
                <span className="summary-value">₹14,63,393</span>
              </div>
              <span className="summary-change positive">+10.61%</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <div className="summary-info">
                <span className="summary-label">Monthly Growth</span>
                <span className="summary-value">₹1,24,500</span>
              </div>
              <span className="summary-change positive">+75.53%</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-item">
              <div className="summary-info">
                <span className="summary-label">Active Investments</span>
                <span className="summary-value">₹6,80,000</span>
              </div>
              <span className="summary-change negative">
                <TrendingDown size={13} /> -2.4%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
