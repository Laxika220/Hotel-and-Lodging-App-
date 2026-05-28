import { Sparkles, Mic, MapPin, AlertOctagon, Leaf, Lightbulb, Zap, ThumbsUp, Brain, Shield } from "lucide-react";

const smartFeatures = [
  {
    id: 1,
    icon: Brain,
    title: "AI Room Recommendations",
    description: "Intelligent room suggestions based on guest preferences, booking history, and real-time availability",
    status: "active",
    color: "blue",
    stats: { accuracy: "94%", suggestions: "1,247" },
  },
  {
    id: 2,
    icon: Mic,
    title: "Voice-Based Room Service",
    description: "Hands-free ordering system with natural language processing for seamless guest interactions",
    status: "active",
    color: "purple",
    stats: { requests: "856", satisfaction: "96%" },
  },
  {
    id: 3,
    icon: MapPin,
    title: "Tourist Recommendation Engine",
    description: "Personalized local attractions, restaurants, and activities based on guest interests and weather",
    status: "active",
    color: "green",
    stats: { recommendations: "2,134", conversion: "78%" },
  },
  {
    id: 4,
    icon: AlertOctagon,
    title: "Emergency Assistance System",
    description: "24/7 emergency response with instant alerts to security, medical staff, and management",
    status: "standby",
    color: "red",
    stats: { responseTime: "<2 min", incidents: "12" },
  },
  {
    id: 5,
    icon: Leaf,
    title: "Eco-Friendly Energy Monitor",
    description: "Real-time energy consumption tracking and automated optimization for sustainable operations",
    status: "active",
    color: "emerald",
    stats: { saved: "18%", reduction: "2.4 tons CO₂" },
  },
  {
    id: 6,
    icon: Lightbulb,
    title: "Smart Room Automation",
    description: "IoT-powered climate control, lighting, and amenities that adapt to guest preferences",
    status: "active",
    color: "amber",
    stats: { rooms: "85", automated: "340 actions/day" },
  },
];

const colorConfig: Record<string, { bg: string; text: string; icon: string; border: string }> = {
  blue: { bg: "bg-blue-50", text: "text-blue-700", icon: "bg-blue-500", border: "border-blue-200" },
  purple: { bg: "bg-purple-50", text: "text-purple-700", icon: "bg-purple-500", border: "border-purple-200" },
  green: { bg: "bg-green-50", text: "text-green-700", icon: "bg-green-500", border: "border-green-200" },
  red: { bg: "bg-red-50", text: "text-red-700", icon: "bg-red-500", border: "border-red-200" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", icon: "bg-emerald-500", border: "border-emerald-200" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", icon: "bg-amber-500", border: "border-amber-200" },
};

const recentActivity = [
  { id: 1, feature: "AI Recommendations", action: "Suggested Deluxe Suite to Sarah Johnson", time: "2 mins ago", success: true },
  { id: 2, feature: "Voice Service", action: "Room 305 ordered breakfast via voice command", time: "8 mins ago", success: true },
  { id: 3, feature: "Tourist Engine", action: "Recommended 5 local attractions to guest in Room 204", time: "15 mins ago", success: true },
  { id: 4, feature: "Energy Monitor", action: "Optimized HVAC settings in unoccupied rooms", time: "23 mins ago", success: true },
  { id: 5, feature: "Room Automation", action: "Adjusted lighting based on time of day - 12 rooms", time: "35 mins ago", success: true },
];

export function SmartFeatures() {
  const activeFeatures = smartFeatures.filter((f) => f.status === "active").length;
  const totalAutomations = 12847;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Smart Features</h1>
          <p className="text-slate-600 mt-1">AI-powered automation and intelligent guest services</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
            <span className="text-sm font-medium text-green-700">{activeFeatures} Active Systems</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Automations</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-2">{totalAutomations.toLocaleString()}</h3>
              <p className="text-xs text-slate-500 mt-1">This month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Guest Satisfaction</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">96%</h3>
              <p className="text-xs text-green-600 mt-1">+4% from last month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ThumbsUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Energy Savings</p>
              <h3 className="text-3xl font-bold text-emerald-600 mt-2">18%</h3>
              <p className="text-xs text-slate-500 mt-1">Compared to baseline</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Response Time</p>
              <h3 className="text-3xl font-bold text-purple-600 mt-2">&lt;2min</h3>
              <p className="text-xs text-slate-500 mt-1">Emergency alerts</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Smart Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {smartFeatures.map((feature) => {
          const colors = colorConfig[feature.color];
          return (
            <div
              key={feature.id}
              className={`rounded-xl border-2 ${colors.bg} ${colors.border} p-6 hover:shadow-xl transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 ${colors.icon} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`font-bold text-lg ${colors.text}`}>{feature.title}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        feature.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {feature.status === "active" ? "Active" : "Standby"}
                    </span>
                  </div>
                  <p className="text-slate-700 text-sm mb-4">{feature.description}</p>

                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(feature.stats).map(([key, value]) => (
                      <div key={key} className="p-3 bg-white/70 rounded-lg">
                        <p className="text-xs text-slate-600 capitalize mb-1">{key}</p>
                        <p className={`font-bold ${colors.text}`}>{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button className={`flex-1 py-2 ${colors.icon} text-white rounded-lg hover:opacity-90 transition-all font-medium text-sm`}>
                      Configure
                    </button>
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all font-medium text-sm text-slate-700">
                      View Logs
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <h3 className="font-bold text-lg text-slate-900">Recent Smart Activity</h3>
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{activity.action}</p>
                  <p className="text-sm text-slate-600">
                    <span className="font-medium">{activity.feature}</span> • {activity.time}
                  </p>
                </div>
              </div>
              {activity.success && (
                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-medium">Success</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-bold text-lg mb-2">AI-Powered Insights</h3>
          <p className="text-sm text-blue-100 mb-4">
            Machine learning algorithms continuously improve guest experience and operational efficiency
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>Learning from 10,000+ interactions</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-bold text-lg mb-2">Sustainability Focus</h3>
          <p className="text-sm text-emerald-100 mb-4">
            Automated energy optimization reducing carbon footprint while maintaining comfort
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>2.4 tons CO₂ saved this month</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-bold text-lg mb-2">Guest Safety First</h3>
          <p className="text-sm text-purple-100 mb-4">
            Advanced security systems with instant emergency response and real-time monitoring
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>24/7 automated safety checks</span>
          </div>
        </div>
      </div>

      {/* Voice Command Demo */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <Mic className="w-6 h-6 text-purple-600" />
          <h3 className="font-bold text-lg text-slate-900">Voice Command Examples</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { command: "Order breakfast to room 305", response: "Breakfast order confirmed for Room 305" },
            { command: "Set room temperature to 22°C", response: "Temperature adjusted to 22°C" },
            { command: "Recommend restaurants nearby", response: "Showing 8 top-rated restaurants within 2km" },
            { command: "Call housekeeping", response: "Housekeeping request sent, ETA 10 minutes" },
            { command: "Book spa appointment", response: "Available slots: 2 PM, 4 PM, 6 PM today" },
            { command: "Late checkout request", response: "Late checkout approved until 6 PM" },
          ].map((item, idx) => (
            <div key={idx} className="p-4 bg-gradient-to-br from-purple-50 to-white border border-purple-200 rounded-lg">
              <div className="flex items-start gap-2 mb-2">
                <Mic className="w-4 h-4 text-purple-600 mt-0.5" />
                <p className="text-sm font-medium text-slate-900">{item.command}</p>
              </div>
              <p className="text-xs text-slate-600 pl-6 italic">"{item.response}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
