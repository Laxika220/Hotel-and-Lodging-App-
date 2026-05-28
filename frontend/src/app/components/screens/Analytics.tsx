import { TrendingUp, DollarSign, Users, Calendar, Percent, MapPin } from "lucide-react";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 45000, expenses: 28000, profit: 17000 },
  { month: "Feb", revenue: 52000, expenses: 30000, profit: 22000 },
  { month: "Mar", revenue: 48000, expenses: 29000, profit: 19000 },
  { month: "Apr", revenue: 61000, expenses: 32000, profit: 29000 },
  { month: "May", revenue: 67000, expenses: 35000, profit: 32000 },
  { month: "Jun", revenue: 71000, expenses: 36000, profit: 35000 },
];

const bookingTrends = [
  { week: "Week 1", bookings: 42, cancellations: 3 },
  { week: "Week 2", bookings: 38, cancellations: 5 },
  { week: "Week 3", bookings: 55, cancellations: 4 },
  { week: "Week 4", bookings: 48, cancellations: 2 },
];

const roomTypeRevenue = [
  { name: "Deluxe Suite", value: 35, color: "#3b82f6" },
  { name: "Executive", value: 25, color: "#8b5cf6" },
  { name: "Family Suite", value: 20, color: "#10b981" },
  { name: "Presidential", value: 15, color: "#f59e0b" },
  { name: "Standard", value: 5, color: "#6b7280" },
];

const popularDishes = [
  { name: "Grilled Salmon", orders: 234, revenue: 7488 },
  { name: "Wagyu Steak", orders: 156, revenue: 10140 },
  { name: "Breakfast Combo", orders: 423, revenue: 7614 },
  { name: "Margherita Pizza", orders: 312, revenue: 6864 },
  { name: "Chocolate Lava Cake", orders: 289, revenue: 3468 },
];

const occupancyData = [
  { day: "Mon", rate: 68 },
  { day: "Tue", rate: 72 },
  { day: "Wed", rate: 65 },
  { day: "Thu", rate: 58 },
  { day: "Fri", rate: 85 },
  { day: "Sat", rate: 92 },
  { day: "Sun", rate: 88 },
];

export function Analytics() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics Dashboard</h1>
          <p className="text-slate-600 mt-1">Comprehensive business insights and metrics</p>
        </div>
        <div className="flex gap-3">
          <select className="px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>Last Year</option>
          </select>
          <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
            Download Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Revenue</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">$344K</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +22.5% vs last period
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
              <p className="text-slate-600 text-sm">Total Bookings</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-2">1,247</h3>
              <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +18% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Avg Occupancy</p>
              <h3 className="text-3xl font-bold text-purple-600 mt-2">76%</h3>
              <p className="text-xs text-purple-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +5% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Unique Guests</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-2">892</h3>
              <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12% vs last period
              </p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg text-slate-900">Revenue & Profit Analysis</h3>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-slate-600">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-slate-600">Expenses</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-600">Profit</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
            <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Booking Trends & Room Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Booking Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bookingTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="bookings" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="cancellations" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-6">Revenue by Room Type</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={roomTypeRevenue}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roomTypeRevenue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {roomTypeRevenue.map((room) => (
              <div key={room.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: room.color }}></div>
                <span className="text-sm text-slate-600">{room.name}</span>
                <span className="text-sm font-medium text-slate-900 ml-auto">{room.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Occupancy Heatmap */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="font-bold text-lg text-slate-900 mb-6">Weekly Occupancy Heatmap</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={occupancyData}>
            <defs>
              <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="day" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Area type="monotone" dataKey="rate" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorOccupancy)" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-7 gap-2 mt-4">
          {occupancyData.map((day) => (
            <div key={day.day} className="text-center">
              <p className="text-xs text-slate-600 mb-1">{day.day}</p>
              <div
                className={`p-3 rounded-lg ${
                  day.rate >= 80
                    ? "bg-green-100 text-green-700"
                    : day.rate >= 60
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                <span className="text-lg font-bold">{day.rate}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Dishes & Customer Retention */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Top Performing Dishes</h3>
          <div className="space-y-3">
            {popularDishes.map((dish, index) => (
              <div key={dish.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{dish.name}</p>
                    <p className="text-xs text-slate-600">{dish.orders} orders</p>
                  </div>
                </div>
                <span className="font-bold text-green-600">${dish.revenue.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6" />
            <h3 className="font-bold text-lg">Customer Retention Metrics</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Repeat Customers</span>
                <span className="text-2xl font-bold">68%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: "68%" }}></div>
              </div>
            </div>
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Customer Loyalty Rate</span>
                <span className="text-2xl font-bold">82%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: "82%" }}></div>
              </div>
            </div>
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Avg Stay Duration</span>
                <span className="text-2xl font-bold">3.2 nights</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peak Season Analysis */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="w-6 h-6 text-purple-600" />
          <h3 className="font-bold text-lg text-slate-900">Peak Season Analysis</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg">
            <p className="text-sm text-green-700 mb-2">Summer (Jun-Aug)</p>
            <p className="text-2xl font-bold text-green-900">Peak</p>
            <p className="text-xs text-green-600 mt-1">92% avg occupancy</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-700 mb-2">Spring (Mar-May)</p>
            <p className="text-2xl font-bold text-amber-900">High</p>
            <p className="text-xs text-amber-600 mt-1">78% avg occupancy</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700 mb-2">Fall (Sep-Nov)</p>
            <p className="text-2xl font-bold text-blue-900">Medium</p>
            <p className="text-xs text-blue-600 mt-1">65% avg occupancy</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-lg">
            <p className="text-sm text-slate-700 mb-2">Winter (Dec-Feb)</p>
            <p className="text-2xl font-bold text-slate-900">Low</p>
            <p className="text-xs text-slate-600 mt-1">52% avg occupancy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
