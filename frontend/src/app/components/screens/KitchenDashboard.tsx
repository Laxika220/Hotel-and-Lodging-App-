import { useState } from "react";
import { ChefHat, Clock, AlertTriangle, CheckCircle2, PlayCircle, Package } from "lucide-react";

type OrderStatus = "pending" | "preparing" | "ready" | "served";

interface Order {
  id: number;
  table: number;
  items: string[];
  time: string;
  priority: "low" | "medium" | "high";
  status: OrderStatus;
  estimatedTime: number;
}

const orders: Order[] = [
  { id: 1, table: 5, items: ["2x Breakfast Combo", "1x Avocado Toast"], time: "10:15 AM", priority: "high", status: "pending", estimatedTime: 15 },
  { id: 2, table: 12, items: ["1x Grilled Salmon", "1x Caesar Salad"], time: "10:18 AM", priority: "medium", status: "preparing", estimatedTime: 25 },
  { id: 3, table: 8, items: ["2x Margherita Pizza", "2x Fresh Juice"], time: "10:20 AM", priority: "low", status: "preparing", estimatedTime: 20 },
  { id: 4, table: 3, items: ["1x Wagyu Steak", "1x Wine"], time: "10:22 AM", priority: "high", status: "preparing", estimatedTime: 30 },
  { id: 5, table: 15, items: ["3x Caesar Salad"], time: "10:25 AM", priority: "low", status: "ready", estimatedTime: 0 },
  { id: 6, table: 7, items: ["2x Chocolate Lava Cake", "2x Coffee"], time: "10:27 AM", priority: "medium", status: "ready", estimatedTime: 0 },
];

const statusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string }> = {
  pending: { label: "Pending", color: "text-amber-700", bgColor: "bg-amber-100 border-amber-300" },
  preparing: { label: "Preparing", color: "text-blue-700", bgColor: "bg-blue-100 border-blue-300" },
  ready: { label: "Ready", color: "text-green-700", bgColor: "bg-green-100 border-green-300" },
  served: { label: "Served", color: "text-slate-600", bgColor: "bg-slate-100 border-slate-300" },
};

const lowStockItems = [
  { name: "Fresh Salmon", current: 3, minimum: 10, unit: "kg" },
  { name: "Avocados", current: 8, minimum: 20, unit: "pcs" },
  { name: "Mozzarella", current: 2, minimum: 5, unit: "kg" },
];

export function KitchenDashboard() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | "all">("all");

  const filteredOrders = selectedStatus === "all"
    ? orders.filter((o) => o.status !== "served")
    : orders.filter((o) => o.status === selectedStatus);

  const statusCounts = {
    pending: orders.filter((o) => o.status === "pending").length,
    preparing: orders.filter((o) => o.status === "preparing").length,
    ready: orders.filter((o) => o.status === "ready").length,
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Kitchen Dashboard</h1>
          <p className="text-slate-600 mt-1">Live order tracking and kitchen management</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
            <span className="text-sm font-medium text-green-700">Kitchen Active</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Pending Orders</p>
              <h3 className="text-4xl font-bold text-amber-600 mt-2">{statusCounts.pending}</h3>
              <p className="text-xs text-slate-500 mt-1">Waiting to be started</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">In Preparation</p>
              <h3 className="text-4xl font-bold text-blue-600 mt-2">{statusCounts.preparing}</h3>
              <p className="text-xs text-slate-500 mt-1">Currently cooking</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Ready to Serve</p>
              <h3 className="text-4xl font-bold text-green-600 mt-2">{statusCounts.ready}</h3>
              <p className="text-xs text-slate-500 mt-1">Waiting for pickup</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl p-4 border border-slate-200">
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedStatus("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedStatus === "all"
                ? "bg-slate-900 text-white shadow-lg"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Active ({orders.filter((o) => o.status !== "served").length})
          </button>
          {Object.entries(statusConfig).slice(0, 3).map(([status, config]) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status as OrderStatus)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedStatus === status
                  ? `${config.bgColor} ${config.color} border-2`
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {config.label} ({statusCounts[status as keyof typeof statusCounts]})
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredOrders.map((order) => {
          const config = statusConfig[order.status];
          return (
            <div
              key={order.id}
              className={`rounded-xl border-2 p-5 transition-all hover:shadow-lg ${
                order.priority === "high" ? "bg-red-50 border-red-300" : config.bgColor
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Table {order.table}</h3>
                  <p className="text-xs text-slate-600">{order.time}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {order.priority === "high" && (
                    <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded-full flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      URGENT
                    </span>
                  )}
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color} bg-white`}>
                    {config.label}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {order.estimatedTime > 0 && (
                <div className="flex items-center gap-2 mb-4 p-2 bg-white/70 rounded-lg">
                  <Clock className="w-4 h-4 text-slate-600" />
                  <span className="text-sm font-medium text-slate-700">Est. {order.estimatedTime} min</span>
                </div>
              )}

              <div className="flex gap-2">
                {order.status === "pending" && (
                  <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium flex items-center justify-center gap-2">
                    <PlayCircle className="w-4 h-4" />
                    Start Cooking
                  </button>
                )}
                {order.status === "preparing" && (
                  <button className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-medium flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Ready
                  </button>
                )}
                {order.status === "ready" && (
                  <button className="flex-1 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-all font-medium">
                    Mark as Served
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Low Stock Alerts */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <Package className="w-6 h-6 text-red-600" />
          <h3 className="font-bold text-lg text-slate-900">Ingredient Shortage Alerts</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lowStockItems.map((item) => (
            <div key={item.name} className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-slate-900">{item.name}</p>
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Current:</span>
                <span className="font-bold text-red-600">{item.current} {item.unit}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-600">Minimum:</span>
                <span className="text-sm text-slate-700">{item.minimum} {item.unit}</span>
              </div>
              <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all text-sm font-medium">
                Order Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Chef Task Queue */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <ChefHat className="w-6 h-6" />
          <h3 className="font-bold text-lg">Chef Task Queue</h3>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-lg">
            <span className="font-medium">Chef Marcus - Station 1</span>
            <span className="text-sm text-slate-300">2 orders active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-lg">
            <span className="font-medium">Chef Sarah - Station 2</span>
            <span className="text-sm text-slate-300">3 orders active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-lg">
            <span className="font-medium">Chef David - Desserts</span>
            <span className="text-sm text-slate-300">1 order active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
