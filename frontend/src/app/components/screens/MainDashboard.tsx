import { useEffect, useState } from "react";
import {
  DoorOpen, Users, Calendar, DollarSign, TrendingUp, UtensilsCrossed,
  Clock, CheckCircle2, AlertCircle, Package, Sparkles, Loader2,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { api } from "../../api";

const revenueData = [
  { month: "Jan", revenue: 45000, bookings: 120 },
  { month: "Feb", revenue: 52000, bookings: 135 },
  { month: "Mar", revenue: 48000, bookings: 128 },
  { month: "Apr", revenue: 61000, bookings: 152 },
  { month: "May", revenue: 55000, bookings: 145 },
  { month: "Jun", revenue: 67000, bookings: 168 },
];

const roomStatusData = [
  { name: "Occupied", value: 65, color: "#10b981" },
  { name: "Available", value: 25, color: "#3b82f6" },
  { name: "Cleaning", value: 7, color: "#f59e0b" },
  { name: "Maintenance", value: 3, color: "#ef4444" },
];

const recentActivity = [
  { id: 1, type: "booking", guest: "Sarah Johnson", action: "Checked in to Room 305", time: "5 mins ago" },
  { id: 2, type: "order", guest: "Table 12", action: "Ordered 2x Breakfast Combo", time: "12 mins ago" },
  { id: 3, type: "payment", guest: "Michael Chen", action: "Payment received - $450", time: "23 mins ago" },
  { id: 4, type: "maintenance", guest: "Room 204", action: "Maintenance request completed", time: "1 hour ago" },
  { id: 5, type: "feedback", guest: "Emma Davis", action: "Left 5-star review", time: "2 hours ago" },
];

export function MainDashboard() {
  const [aiInsight, setAiInsight] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [inventoryCount, setInventoryCount] = useState(0);
  const [lowStockCount, setLowStockCount] = useState(0);

  useEffect(() => {
    api.inventory.getAll().then((items) => {
      setInventoryCount(items.length);
      setLowStockCount(items.filter((i) => i.quantity <= 20).length);
    }).catch(() => {});
  }, []);

  const handleAiInsight = async () => {
    try {
      setAiLoading(true);
      const result = await api.ai.analyze();
      setAiInsight(result);
    } catch (e: any) {
      setAiInsight(`Error: ${e.message}`);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <button
          onClick={handleAiInsight}
          disabled={aiLoading}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90 transition-all shadow-lg shadow-purple-500/30 disabled:opacity-50"
        >
          {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          AI Insights
        </button>
      </div>

      {/* AI Insight Banner */}
      {aiInsight && (
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900 mb-2">AI Inventory Analysis</h3>
              <p className="text-slate-700 text-sm whitespace-pre-wrap leading-relaxed">
                {aiInsight.length > 500 ? aiInsight.slice(0, 500) + "..." : aiInsight}
              </p>
              {aiInsight.length > 500 && (
                <button
                  onClick={() => setAiInsight(aiInsight.length > 500 ? aiInsight : aiInsight)}
                  className="text-purple-600 text-sm font-medium mt-2 hover:underline"
                >
                  Read more
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Revenue</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">$67,450</h3>
              <p className="text-green-600 text-sm mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />+12.5% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Occupancy Rate</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">65%</h3>
              <p className="text-blue-600 text-sm mt-2">65 of 100 rooms occupied</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DoorOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Active Guests</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">142</h3>
              <p className="text-purple-600 text-sm mt-2">18 check-ins today</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Inventory Items</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{inventoryCount}</h3>
              {lowStockCount > 0 && (
                <p className="text-amber-600 text-sm mt-2">{lowStockCount} low stock alerts</p>
              )}
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Revenue & Bookings Trend</h3>
            <select className="px-3 py-1 border border-slate-200 rounded-lg text-sm">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-6">Room Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={roomStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                {roomStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {roomStatusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <span className="font-medium text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Restaurant & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900">Restaurant Orders</h3>
            <UtensilsCrossed className="w-5 h-5 text-amber-500" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <div><p className="font-medium text-slate-900">Pending</p><p className="text-sm text-slate-600">Table 5, 8, 12</p></div>
              <span className="text-2xl font-bold text-amber-600">8</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div><p className="font-medium text-slate-900">Preparing</p><p className="text-sm text-slate-600">Kitchen active</p></div>
              <span className="text-2xl font-bold text-blue-600">12</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div><p className="font-medium text-slate-900">Ready</p><p className="text-sm text-slate-600">For serving</p></div>
              <span className="text-2xl font-bold text-green-600">5</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all">
              <Calendar className="w-6 h-6 mx-auto mb-2" /><span className="text-sm font-medium">New Booking</span>
            </button>
            <button className="p-4 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all">
              <CheckCircle2 className="w-6 h-6 mx-auto mb-2" /><span className="text-sm font-medium">Check-in</span>
            </button>
            <button className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
              <UtensilsCrossed className="w-6 h-6 mx-auto mb-2" /><span className="text-sm font-medium">Take Order</span>
            </button>
            <button className="p-4 bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-lg hover:shadow-lg transition-all">
              <AlertCircle className="w-6 h-6 mx-auto mb-2" /><span className="text-sm font-medium">Report Issue</span>
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-4">Alerts & Notifications</h3>
          <div className="space-y-3">
            {lowStockCount > 0 && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-900">Low Stock Alert</p>
                    <p className="text-xs text-red-700">{lowStockCount} items need reorder</p>
                  </div>
                </div>
              </div>
            )}
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-900">Maintenance Due</p>
                  <p className="text-xs text-amber-700">Room 305 - AC service</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-start gap-2">
                <Package className="w-4 h-4 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Delivery Arrived</p>
                  <p className="text-xs text-blue-700">Fresh supplies received</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
                  <span className="font-medium text-slate-700">{activity.guest.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-medium text-slate-900">{activity.guest}</p>
                  <p className="text-sm text-slate-600">{activity.action}</p>
                </div>
              </div>
              <span className="text-sm text-slate-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
